import {
    db
} from "../firebase";
import {
    doc,
    deleteDoc
} from "firebase/firestore";
import dayjs from "dayjs";

export default function TransactionItem({
    id,
    tx,
    categories
}) {
    const cat = categories[tx.category];
    if (!cat) return null;

    const deleteTransaction = async () => {
        if (window.confirm("Delete transaction?")) {
            try {
                await deleteDoc(doc(db, 'transactions', id));
            } catch (error) {
                console.error("Error deleting transaction:", error);
                alert("Failed to delete transaction");
            }
        }
    };

    return ( <
        div className = "item" >
        <
        span > {
            dayjs(tx.createdAt).format('DD.MM.YYYY HH:mm')
        } < /span> <
        span > {
            cat.name
        } < /span> <
        span className = {
            cat.type
        } > {
            cat.type === 'income' ? '+' : '-'
        } {
            Math.abs(tx.amount)
        }
        KGS <
        /span> <
        button onClick = {
            deleteTransaction
        } > 🗑 < /button> < /
        div >
    );
}