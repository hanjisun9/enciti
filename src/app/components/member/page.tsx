import Mem127 from "./127/page";
import Mem20 from "./2020/page";
import Mem21 from "./2021/page";
import MemDjj from "./djj/page";
import MemDream from "./dream/page";
import MemU from "./u/page";
import MemWayV from "./wayv/page";
import MemWish from "./wish/page";

export default function Member() {
    return(
        <div className="member">
            <Mem127/>
            <Mem20/>
            <Mem21/>
            <MemDjj/>
            <MemDream/>
            <MemU/>
            <MemWayV/>
            <MemWish/>
        </div>
    )
}