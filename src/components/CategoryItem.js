import {
    db
} from "../firebase";
import {
    doc,
    deleteDoc
} from "firebase/firestore";

export default function CategoryItem({
    id,
    cat
}) {
    const deleteCategory = async () => {
        if (window.confirm("Delete category?")) {
            try {
                await deleteDoc(doc(db, 'categories', id));
                alert("Category deleted!");
            } catch (error) {
                console.error("Error deleting category:", error);
                alert("Failed to delete category");
            }
        }
    };

    return ( <
        div className = "item" >
        <
        span > {
            cat.name
        } < /span> <
        span className = {
            cat.type
        } > {
            cat.type
        } < /span> <
        span > < /span> <
        button onClick = {
            deleteCategory
        } > 🗑 < /button> < /
        div >
    );
}