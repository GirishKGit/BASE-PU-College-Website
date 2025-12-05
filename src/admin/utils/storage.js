// Storage utility for managing content in localStorage

const STORAGE_KEYS = {
    NEWS: 'base_news',
    TOPPERS: 'base_toppers',
    GALLERY: 'base_gallery',
    CONTENT: 'base_content'
};

// Generic storage functions
export const saveData = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving data:', error);
        return false;
    }
};

export const getData = (key, defaultValue = []) => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error('Error getting data:', error);
        return defaultValue;
    }
};

// News management
export const getNews = () => getData(STORAGE_KEYS.NEWS, []);
export const saveNews = (news) => saveData(STORAGE_KEYS.NEWS, news);

export const addNews = (newsItem) => {
    const news = getNews();
    const newItem = {
        id: Date.now(),
        ...newsItem,
        createdAt: new Date().toISOString()
    };
    news.unshift(newItem);
    return saveNews(news);
};

export const updateNews = (id, updates) => {
    const news = getNews();
    const index = news.findIndex(item => item.id === id);
    if (index !== -1) {
        news[index] = { ...news[index], ...updates, updatedAt: new Date().toISOString() };
        return saveNews(news);
    }
    return false;
};

export const deleteNews = (id) => {
    const news = getNews();
    const filtered = news.filter(item => item.id !== id);
    return saveNews(filtered);
};

// Toppers management
export const getToppers = () => getData(STORAGE_KEYS.TOPPERS, []);
export const saveToppers = (toppers) => saveData(STORAGE_KEYS.TOPPERS, toppers);

export const addTopper = (topper) => {
    const toppers = getToppers();
    const newTopper = {
        id: Date.now(),
        ...topper,
        createdAt: new Date().toISOString()
    };
    toppers.push(newTopper);
    return saveToppers(toppers);
};

export const updateTopper = (id, updates) => {
    const toppers = getToppers();
    const index = toppers.findIndex(item => item.id === id);
    if (index !== -1) {
        toppers[index] = { ...toppers[index], ...updates };
        return saveToppers(toppers);
    }
    return false;
};

export const deleteTopper = (id) => {
    const toppers = getToppers();
    const filtered = toppers.filter(item => item.id !== id);
    return saveToppers(filtered);
};

// Gallery management
export const getGallery = () => getData(STORAGE_KEYS.GALLERY, []);
export const saveGallery = (images) => saveData(STORAGE_KEYS.GALLERY, images);

export const addImage = (image) => {
    const gallery = getGallery();
    const newImage = {
        id: Date.now(),
        ...image,
        uploadedAt: new Date().toISOString()
    };
    gallery.unshift(newImage);
    return saveGallery(gallery);
};

export const deleteImage = (id) => {
    const gallery = getGallery();
    const filtered = gallery.filter(item => item.id !== id);
    return saveGallery(filtered);
};
