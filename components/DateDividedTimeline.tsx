import { Fragment, ReactNode, useMemo } from 'react';
import { OrderDirection } from '../../localComponents/types/enums';
import { Models } from '../../localComponents/types/models';
import { HorizontalLineWithText } from './HorizontalLineWithText';
import { groupBy } from '../helpers/CollectionHelpers';
import { formatDate, formatDateDifferenceAndAge } from '../helpers/Formatters';

interface DateDividedTimelineProps<T> {
    items: T[];
    dateSelector: (item: T) => string;
    groupKeySelector?: (item: T) => string;
    orderDirection?: OrderDirection;
    itemToDOM: (item: T) => ReactNode;
    noItemsDOM?: ReactNode;
    birthDate?: string;
    timeOfBirth?: string | null;
}

export const DateDividedTimeline = <T extends Models.IId<string>>(props: DateDividedTimelineProps<T>) => {

    const { items, orderDirection, dateSelector, groupKeySelector } = props;
    const dateGroups = useMemo(() => groupBy(items, item => groupKeySelector
        ? groupKeySelector(item)
        : formatDate(new Date(dateSelector(item)))), [ items, dateSelector, groupKeySelector ]);
    const sortedGroups = useMemo(() => dateGroups
        .sort((a,b) =>  orderDirection === OrderDirection.Descending
            ? b.key.localeCompare(a.key)
            : a.key.localeCompare(b.key)
    ), [ dateGroups, orderDirection ]);

    const now = new Date();
    return (
        <>
            {sortedGroups.length > 0
            ? sortedGroups.map(dateGroup => {
                const date = new Date(dateGroup.key);
                const deltaText = formatDateDifferenceAndAge(date, now, props.birthDate, props.timeOfBirth);
                const headerText = `${dateGroup.key} (${deltaText})`;
                return (
                    <Fragment key={dateGroup.key}>
                        <HorizontalLineWithText text={headerText} />
                        {dateGroup.items.map(item => <Fragment key={item.id}>{props.itemToDOM(item)}</Fragment>)}
                    </Fragment>
                )
            })
            : props.noItemsDOM}
        </>
    );

}