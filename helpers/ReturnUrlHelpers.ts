const AuthorizePath = '/api/logins/oidc/authorize';

export const getSafeReturnUrl = (returnUrl: string | null): string | undefined => {
    if(!returnUrl) {
        return undefined;
    }
    try {
        const url = new URL(returnUrl, window.location.origin);
        const isSafe = url.origin === window.location.origin && url.pathname === AuthorizePath;
        return isSafe ? url.toString() : undefined;
    } catch {
        return undefined;
    }
};

export const getSafeRedirectPath = (redirectPath: string | null): string | undefined => {
    if(!redirectPath || !redirectPath.startsWith('/') || redirectPath.startsWith('//')) {
        return undefined;
    }
    try {
        const url = new URL(redirectPath, window.location.origin);
        if(url.origin !== window.location.origin) {
            return undefined;
        }
        return url.pathname + url.search + url.hash;
    } catch {
        return undefined;
    }
};
