const getExtensionFromMime= (mime) => {
    const map = {
        "image/jpeg": ".jpg",
        "image/png": ".png",
        "application/pdf": ".pdf",
        "application/msword": ".doc",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
    };

    return map[mime] || null;
}

export default getExtensionFromMime;