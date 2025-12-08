import { Image } from "@chakra-ui/react";
import React from "react";

export const AppleBtn = ({ status }) => {
    return (
        <a
            href="/users/auth/apple/?state=homepage_hero&amp;origin=https://streeteasy.com/#"
            data-testid="apple-button"
            className="styled__ButtonActionBase-sc-1y07t72-1 ftSJil styled__ServiceActionButton-sc-177wr3j-0 jYTejH"
        >
            <span className="styled__IconWrapper-sc-1dk9gmp-2 kWkSoR">
                <svg
                    viewBox="0 0 31 44"
                    width="23px"
                    focusable="false"
                    className="styled__AppleWrapper-sc-1dk9gmp-0 URYGj"
                >
                    <g
                        fill="none"
                        fill-rule="evenodd"
                        className="styled__AppleOutline-sc-1dk9gmp-1 joMpn"
                    >
                        <path
                            d="M15.7099491,14.8846154 C16.5675461,14.8846154 17.642562,14.3048315 18.28274,13.5317864 C18.8625238,12.8312142 19.2852829,11.852829 19.2852829,10.8744437 C19.2852829,10.7415766 19.2732041,10.6087095 19.2490464,10.5 C18.2948188,10.5362365 17.1473299,11.140178 16.4588366,11.9494596 C15.9152893,12.56548 15.4200572,13.5317864 15.4200572,14.5222505 C15.4200572,14.6671964 15.4442149,14.8121424 15.4562937,14.8604577 C15.5166879,14.8725366 15.6133185,14.8846154 15.7099491,14.8846154 Z M12.6902416,29.5 C13.8618881,29.5 14.3812778,28.714876 15.8428163,28.714876 C17.3285124,28.714876 17.6546408,29.4758423 18.9591545,29.4758423 C20.2395105,29.4758423 21.0971074,28.292117 21.9063891,27.1325493 C22.8123013,25.8038779 23.1867451,24.4993643 23.2109027,24.4389701 C23.1263509,24.4148125 20.6743484,23.4122695 20.6743484,20.5979021 C20.6743484,18.1579784 22.6069612,17.0588048 22.7156707,16.974253 C21.4353147,15.1382708 19.490623,15.0899555 18.9591545,15.0899555 C17.5217737,15.0899555 16.3501271,15.9596313 15.6133185,15.9596313 C14.8161157,15.9596313 13.7652575,15.1382708 12.521138,15.1382708 C10.1536872,15.1382708 7.75,17.0950413 7.75,20.7911634 C7.75,23.0861411 8.64383344,25.513986 9.74300699,27.0842339 C10.6851558,28.4129053 11.5065162,29.5 12.6902416,29.5 Z"
                            fill="#000000"
                            fill-rule="nonzero"
                            id=""
                        ></path>
                    </g>
                </svg>
            </span>
            <span className="Typography__Caps-sc-100sue7-2 styled__ButtonText-sc-177wr3j-3 dPLLaV fhlaoq">
                Sign {status === "signup" ? "up" : "in"} with Apple
            </span>
        </a>
    );
};

export const GoogleBtn = ({ status }) => {
    return (
        <div>
            <a
                href="/users/auth/google_oauth2/?state=homepage_hero&amp;origin=https://streeteasy.com/#"
                data-testid="google-button"
                className="styled__ButtonActionBase-sc-1y07t72-1 ftSJil styled__ServiceActionButton-sc-177wr3j-0 jYTejH"
            >
                <Image
                    alt=""
                    aria-hidden="true"
                    src="data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='15' height='15'%3e%3cdefs%3e%3cclipPath id='b'%3e%3cpath d='M0 0h15v15H0z'/%3e%3c/clipPath%3e%3cclipPath id='c'%3e%3cpath d='M0 0h15v15H0z'/%3e%3c/clipPath%3e%3cclipPath id='d'%3e%3cpath d='M0 0h15v15H0z'/%3e%3c/clipPath%3e%3cclipPath id='e'%3e%3cpath d='M0 0h15v15H0z'/%3e%3c/clipPath%3e%3cmask id='g'%3e%3cg filter='url(%23a)'%3e%3cpath d='M0 0h15v15H0z' style='fill:black%3bfill-opacity:.984314%3bstroke:none'/%3e%3c/g%3e%3c/mask%3e%3cmask id='i'%3e%3cg filter='url(%23a)'%3e%3cpath d='M0 0h15v15H0z' style='fill:black%3bfill-opacity:.988235%3bstroke:none'/%3e%3c/g%3e%3c/mask%3e%3cmask id='k'%3e%3cg filter='url(%23a)'%3e%3cpath d='M0 0h15v15H0z' style='fill:black%3bfill-opacity:.988235%3bstroke:none'/%3e%3c/g%3e%3c/mask%3e%3cmask id='m'%3e%3cg filter='url(%23a)'%3e%3cpath d='M0 0h15v15H0z' style='fill:black%3bfill-opacity:.988235%3bstroke:none'/%3e%3c/g%3e%3c/mask%3e%3cg id='f' clip-path='url(%23b)'%3e%3cpath d='M3.559 6.11c-.82-.626-1.63-1.262-2.43-1.907C2.172 2.227 3.785.961 5.96.41c2.394-.508 4.535.012 6.418 1.55.07.056.113.118.129.192-.676.68-1.356 1.36-2.035 2.035-.028.024-.059.024-.086 0-.953-.851-2.067-1.195-3.34-1.023-1.715.332-2.875 1.313-3.488 2.945Zm0 0' style='stroke:none%3bfill-rule:evenodd%3bfill:%23e94134%3bfill-opacity:1'/%3e%3c/g%3e%3cg id='h' clip-path='url(%23c)'%3e%3cpath d='M1.129 4.203c.8.645 1.61 1.281 2.43 1.906a4.485 4.485 0 0 0-.16 2.11c.05.226.101.449.16.672a59.924 59.924 0 0 0-2.43 1.875C.215 8.906.094 6.992.762 5.023c.101-.285.226-.558.367-.82Zm0 0' style='stroke:none%3bfill-rule:evenodd%3bfill:%23f9ba08%3bfill-opacity:1'/%3e%3c/g%3e%3cg id='j' clip-path='url(%23d)'%3e%3cpath d='M12.465 12.992c-.781-.613-1.563-1.23-2.344-1.844a3.339 3.339 0 0 0 1.438-2.226H7.633V6.109c2.293-.011 4.582 0 6.867.028a8.506 8.506 0 0 1-.523 4.777 6.369 6.369 0 0 1-1.512 2.078Zm0 0' style='stroke:none%3bfill-rule:evenodd%3bfill:%234285f3%3bfill-opacity:1'/%3e%3c/g%3e%3cg id='l' clip-path='url(%23e)'%3e%3cpath d='M3.559 8.89c.472 1.262 1.332 2.157 2.578 2.68 1.398.473 2.726.332 3.984-.422l2.344 1.844a6.525 6.525 0 0 1-3.516 1.656c-2.781.395-5.097-.449-6.957-2.535a6.76 6.76 0 0 1-.863-1.347 59.924 59.924 0 0 1 2.43-1.875Zm0 0' style='stroke:none%3bfill-rule:evenodd%3bfill:%2334a753%3bfill-opacity:1'/%3e%3c/g%3e%3cfilter id='a' width='100%25' height='100%25' x='0%25' y='0%25' filterUnits='objectBoundingBox'%3e%3cfeColorMatrix in='SourceGraphic' values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0'/%3e%3c/filter%3e%3c/defs%3e%3cuse xlink:href='%23f' mask='url(%23g)'/%3e%3cuse xlink:href='%23h' mask='url(%23i)'/%3e%3cuse xlink:href='%23j' mask='url(%23k)'/%3e%3cuse xlink:href='%23l' mask='url(%23m)'/%3e%3c/svg%3e"
                    className="styled__GoogleIcon-sc-177wr3j-1 iNOUJN"
                />
                Sign {status === "signup" ? "up" : "in"} with Google
            </a>
        </div>
    );
};
