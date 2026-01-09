const validateFileExtension = (filename) => {
    const allowedExtensions = [
        ".pdf",
        ".doc",
        ".docx",
        ".jpg",
        ".jpeg",
        ".png"
    ];

    const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));

    return allowedExtensions.includes(ext);
}

export default validateFileExtension;