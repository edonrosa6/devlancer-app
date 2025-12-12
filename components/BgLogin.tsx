import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import Svg, {
    Defs,
    G,
    Path,
    Use
} from "react-native-svg";

type Props = { style?: StyleProp<ViewStyle> };

export default function LoginBg({ style }: Props) {
    return (
        <Svg viewBox="0 0 2000 1500" style={style}>
            <Defs>
                <Path
                strokeWidth={2}
                strokeOpacity={1}
                id="a"
                d="M.74-509.63l485.39 352.65-185.4 570.61h-599.97l-185.4-570.61L.74-509.63m0-1.24l-486.56 353.51 185.85 571.99h601.42L487.3-157.36.74-510.87z"
                />
            </Defs>
            <G transform="rotate(-160 0 0) translate(1000 750)">
                <Use stroke="#000" href="#a" transform="rotate(10) scale(1.1)" />
                <Use stroke="#002300" href="#a" transform="rotate(20) scale(1.2)" />
                <Use stroke="#002900" href="#a" transform="rotate(30) scale(1.3)" />
                <Use stroke="#003002" href="#a" transform="rotate(40) scale(1.4)" />
                <Use stroke="#00390f" href="#a" transform="rotate(50) scale(1.5)" />
                <Use stroke="#004419" href="#a" transform="rotate(60) scale(1.6)" />
                <Use stroke="#004f22" href="#a" transform="rotate(70) scale(1.7)" />
                <Use stroke="#005a2c" href="#a" transform="rotate(80) scale(1.8)" />
                <Use stroke="#006536" href="#a" transform="rotate(90) scale(1.9)" />
                <Use stroke="#007140" href="#a" transform="rotate(100) scale(2)" />
                <Use stroke="#007d4a" href="#a" transform="rotate(110) scale(2.1)" />
                <Use stroke="#085" href="#a" transform="rotate(120) scale(2.2)" />
                <Use stroke="#28FA3E" href="#a" transform="rotate(130) scale(2.3)" />
                <Use stroke="#28FA3E" href="#a" transform="rotate(140) scale(2.4)" />
                <Use stroke="#28FA3E" href="#a" transform="rotate(150) scale(2.5)" />
                <Use stroke="#28FA3E" href="#a" transform="rotate(160) scale(2.6)" />
            </G>
        </Svg>
    );
}
