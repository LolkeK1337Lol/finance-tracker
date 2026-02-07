import {
    db
} from "../firebase";
import {
    collection,
    addDoc
} from "firebase/firestore";
import {
    useState
} from "react";

export default function CategoryModal({
    close
}) {
    const [name, setName] = useState("");
    const [type, setType] = useState("expense");

    const save = async () => {
        if (!name.trim()) {
            alert("Please enter category name");
            return;
        }

        try {
            await addDoc(collection(db, 'categories'), {
                name: name.trim(),
                type
            });
            close();
        } catch (error) {
            console.error("Error saving category:", error);
            alert("Failed to save category");
        }
    };

    return ( <
        div className = "modal" >
        <
        h3 > Add Category < /h3>

        <
        label > Name: < /label> <
        input placeholder = "Category name"
        value = {
            name
        }
        onChange = {
            e => setName(e.target.value)
        }
        />

        <
        label > Type: < /label> <
        select value = {
            type
        }
        onChange = {
            e => setType(e.target.value)
        } >
        <
        option value = "expense" > Expense < /option> <
        option value = "income" > Income < /option> < /
        select >

        <
        div className = "modal-buttons" >
        <
        button onClick = {
            save
        } > Save < /button> <
        button onClick = {
            close
        } > Cancel < /button> < /
        div > <
        /div>
    );
}