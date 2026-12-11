import { QueryParameters } from "../types/frontendTypes";
import { defaultGlobalizer } from "./Globalizer";

export const getQueryParameter = (params: QueryParameters, key: string) => {
    if(!params) {
        return undefined;
    }
    if(Array.isArray(params)) {
        return params.find(x => x.key === key)?.value;
    }
    return params[key];
}
export const withPreferredLanguage = (params?: QueryParameters): QueryParameters => {
    const effectiveParams = params ?? {};
    const language = defaultGlobalizer.instance?.preferredLanguage;
    if(!language || getQueryParameter(effectiveParams, 'language')) {
        return effectiveParams;
    }
    if(Array.isArray(effectiveParams)) {
        return [ ...effectiveParams, { key: 'language', value: language } ];
    }
    return { ...effectiveParams, language: language };
}
