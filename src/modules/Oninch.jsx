import PrmariBtn from "./PrmariBtn";

export default function Subscribe() {
    return (
        <div className="w-full min-h-[400px]  bg-[url(src/assets/images/background.png)] px-4 py-14">
            <div className="w-full  text-center text-gray-900">
                <p className="uppercase tracking-widest text-sm font-semibold mb-4">
                    Don’t miss anything
                </p>

                <h1 className="text-3xl md:text-4xl font-bold mb-10">
                    Subscribe to the Createx School <br className="hidden md:block" />
                    announcements
                </h1>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <input
                        type="email"
                        placeholder="Your working email"
                        className="w-full sm:w-96 px-4 py-3 rounded-md outline-none text-gray-800"
                    />

                    <PrmariBtn title="Subscribe" />

                </div>

            </div>
        </div>
    );
}
