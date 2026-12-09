import { differenceInDays, differenceInHours, differenceInMonths, differenceInYears, format, isBefore, startOfDay } from 'date-fns';
import { AgeFormat } from '../../localComponents/types/enums';
import { resolveText } from './Globalizer';
import { getBirthDateTime } from './DateHelpers';

export const formatDate = (date: Date, locale?: string) => {
    if(locale) {
        return new Intl.DateTimeFormat(locale, { year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
    }
    return format(date, 'yyyy-MM-dd');
};

export const formatAge = (
    date: Date, 
    birthDate: string, 
    timeOfBirth?: string | null,
    ageFormat: AgeFormat = AgeFormat.CompletedDaysSinceBirth) => {
    
    const birthDateTime = getBirthDateTime(birthDate, timeOfBirth);
    const ageInYears = differenceInYears(date, birthDateTime);
    const ageTextTemplate = resolveText("AgeTemplate");
    if(isBefore(date, birthDateTime)) {
        return resolveText("Age_Prenatal");
    }
    if(ageInYears >= 1) {
        return ageTextTemplate.replace("{0}", `${ageInYears} ${resolveText("years")}`);
    } else {
        const ageInMonths = differenceInMonths(date, birthDateTime);
        switch(ageFormat) {
            case AgeFormat.CompletedDaysSinceBirth:
            {
                if(ageInMonths > 1) {
                    return ageTextTemplate.replace("{0}", `${ageInMonths} ${resolveText("months")}`);
                }
                const ageInDays = differenceInDays(date, birthDateTime);
                if(ageInDays >= 5) {
                    return ageTextTemplate.replace("{0}", `${ageInDays} ${resolveText("days")}`);
                }
                if(!timeOfBirth) {
                    return ageTextTemplate.replace("{0}", `${ageInDays} ${resolveText("days")}`);
                }
                const ageInHours = differenceInHours(date, birthDateTime);
                return ageTextTemplate.replace("{0}", `${ageInHours} ${resolveText("hours")}`);
            }
            case AgeFormat.DayOfLife:
            {
                if(ageInMonths > 6) {
                    return ageTextTemplate.replace("{0}", `${ageInMonths} ${resolveText("months")}`);
                }
                const daysOfLife = differenceInDays(date, startOfDay(birthDateTime)) + 1;
                if(daysOfLife >= 4) {
                    return resolveText("DaysOfLifeTemplate").replace("{0}", daysOfLife.toFixed(0));
                }
                if(!timeOfBirth) {
                    return resolveText("DaysOfLifeTemplate").replace("{0}", daysOfLife.toFixed(0));
                }
                const ageInHours = differenceInHours(date, birthDateTime);
                return ageTextTemplate.replace("{0}", `${ageInHours} ${resolveText("hours")}`);
            }
        }
    }
};

export const formatDateDifference = (date: Date, now: Date) => {
    const daysFromNow = differenceInDays(startOfDay(date), startOfDay(now));
    let deltaText;
    const agoTextTemplate = resolveText("TimeAgoTemplate");
    const inFutureTextTempalte = resolveText("TimeInFutureTemplate");
    if(daysFromNow === 0) {
        deltaText = resolveText("Today");
    } else if(daysFromNow === 1) {
        deltaText = resolveText("Tomorrow");
    } else if(daysFromNow === -1) {
        deltaText = resolveText("Yesterday");
    } else if(Math.abs(daysFromNow) <= 30) {
        if(daysFromNow > 0) {
            deltaText = inFutureTextTempalte.replace("{0}", `${Math.abs(daysFromNow)} ${resolveText("days")}`);
        } else {
            deltaText = agoTextTemplate.replace("{0}", `${Math.abs(daysFromNow)} ${resolveText("days")}`);
        }
    } else if(Math.abs(daysFromNow) <= 365) {
        const monthsFromNow = differenceInMonths(date, now);
        if(monthsFromNow > 0) {
            deltaText = inFutureTextTempalte.replace("{0}", `${Math.abs(monthsFromNow)} ${resolveText("months")}`);
        } else {
            deltaText = agoTextTemplate.replace("{0}", `${Math.abs(monthsFromNow)} ${resolveText("months")}`);
        }
    } else {
        const yearsFromNow = differenceInYears(date, now);
        if(yearsFromNow > 0) {
            deltaText = inFutureTextTempalte.replace("{0}", `${Math.abs(yearsFromNow)} ${resolveText("months")}`);
        } else {
            deltaText = agoTextTemplate.replace("{0}", `${Math.abs(yearsFromNow)} ${resolveText("years")}`);
        }
    }
    return deltaText;
};

export const formatDateDifferenceAndAge = (date: Date, now: Date, birthDate?: string, timeOfBirth?: string | null) => {
    let deltaText = formatDateDifference(date, now);
    if(birthDate) {
        const ageDelta = formatAge(date, birthDate, timeOfBirth);
        deltaText += `, ${ageDelta}`;
    }
    return deltaText;
};
