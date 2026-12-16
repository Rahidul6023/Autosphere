const imagekit = require("../config/imagekit.config");
const { toFile } = require("@imagekit/nodejs");

async function uploadImages(files) {

    const uploadedImages = await Promise.all(

        files.map(async (file) => {

            const response = await imagekit.files.upload({

                file: await toFile(
                    file.buffer,
                    file.originalname
                ),

                fileName: file.originalname,

                folder: "/cars"

            });

            return {
                url: response.url,
                fileId: response.fileId
            };

        })

    );

    return uploadedImages;
}

async function deleteImages(images) {

    const results = await Promise.allSettled(

        images.map(image =>
            imagekit.files.delete(image.fileId)
        )

    );

    results.forEach((result, index) => {

        if (result.status === "rejected") {

            console.error(
                "Failed to delete ImageKit image:",
                images[index].fileId,
                result.reason
            );

        }

    });

    return results;
}

module.exports = { uploadImages, deleteImages};