import { PayslipFileType } from "@/types";
import Ionicons from "@expo/vector-icons/Ionicons";

export const getIconNameByFileType = (fileType: PayslipFileType): keyof typeof Ionicons.glyphMap => {
    if (fileType === "image") {
        return "image-outline";
    }

    return "document-text-outline";
};