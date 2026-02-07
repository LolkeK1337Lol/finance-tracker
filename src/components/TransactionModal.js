import {
    db
} from "../firebase";
import {
    collection,
    addDoc,
    onSnapshot
} from "firebase/firestore";
import {
    useEffect,
    useState
} from "react";

export default function TransactionModal({
    close
}) {
    const [categories, setCategories] = useState([]);
    const [type, setType] = useState("expense");
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onSnapshot(
            collection(db, 'categories'),
            (snapshot) => {
                const categoriesData = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setCategories(categoriesData);
                setLoading(false);
            },
            (error) => {
                console.error("Ошибка загрузки категорий:", error);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const save = async () => {
        if (!category || !amount || amount <= 0) {
            alert("Please fill all fields correctly!");
            return;
        }

        try {
            await addDoc(collection(db, 'transactions'), {
                category,
                amount: Number(amount),
                createdAt: new Date().toISOString()
            });
            close();
        } catch (error) {
            console.error("Error saving transaction:", error);
            alert("Failed to save transaction");
        }
    };

    const filteredCategories = categories.filter(cat => cat.type === type);

    return ( <
            div className = "modal" >
            <
            h3 > Add Transaction < /h3>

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
            label > Category: < /label> <
            select value = {
                category
            }
            onChange = {
                e => setCategory(e.target.value)
            }
            disabled = {
                loading || filteredCategories.length === 0
            } >
            <
            option value = "" > Select category < /option> {
            filteredCategories.map(cat => ( <
                option key = {
                    cat.id
                }
                value = {
                    cat.id
                } > {
                    cat.name
                } <
                /option>
            ))
        } <
        /select>

        <
        label > Amount(KGS): < /label> <
    input type = "number"
    placeholder = "Enter amount"
    value = {
        amount
    }
    onChange = {
        e => setAmount(e.target.value)
    }
    min = "0"
    step = "0.01" /
        >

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