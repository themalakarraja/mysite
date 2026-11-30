const getAssetUrl = (path) => {
    return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
};

export default getAssetUrl;