import Header from "./components/Header";
import Footer from "./components/Footer";
import Decorations from "./components/Decorations";
import AuthForm from "./components/AuthForm";

export default function App() {
    return (
        <>
            <Header />

            <Decorations />

            <main className="main">
                <AuthForm />
            </main>

            <Footer />
        </>
    );
}
