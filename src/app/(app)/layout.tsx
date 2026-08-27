import Navbar from "@/components/Navbar";

export default function AppLayout({ children }: LayoutProps<"/">) {
    return (

        <main className="min-h-full flex flex-col">
            <Navbar />
            {children}
        </main>
    );
}
