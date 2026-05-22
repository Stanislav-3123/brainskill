import {Link} from "react-router-dom";


export const Footer = () => {
    return <>
        <div
            className="flex flex-col sm:gap-8 gap-2 h-fit w-full sm:p-8 p-4 bg-[#334dea] justify-start items-center  overflow-hidden">
            <div className="flex flex-row justify-between w-full">
                <div className="h-fit flex-col justify-between items-start inline-flex w-full">
                    <div className="flex-col justify-start items-start gap-4 flex w-full">
                        <div
                            className="w-[350px] text-white text-2xl font-normal font-['Prosto One'] uppercase leading-[38.40px]">Контакты:
                        </div>
                        <div className="flex-col flex gap-2 sm:flex-row justify-between items-start w-full">
                            <div className="flex flex-col gap-2">
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>ИП
                                    Овчаренко И. И.
                                </div>
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>ИНН:
                                    235600147344
                                </div>
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>ОГРНИП:
                                    324237500418434
                                </div>
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>ОКПО:
                                    2036198236
                                </div>
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>Расчетный
                                    счет:
                                    40802810206810004064
                                </div>
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>Банк:
                                    ФИЛИАЛ "ЦЕНТРАЛЬНЫЙ" БАНКА ВТБ (ПАО)
                                </div>
                                <div className="self-stretch h-10 pt-4 flex-col justify-start items-start flex">
                                    <Link to={'/documents'}
                                          className="self-stretch h-20 rounded-[50px] justify-start items-center gap-1 inline-flex">
                                        <div
                                            className="text-white text-2xl hover:underline font-semibold font-['Inter'] uppercase">Документы
                                            сайта
                                        </div>
                                    </Link>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>БИК:
                                    044525411
                                </div>
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>Корр.
                                    счет:
                                    30101810145250000411
                                </div>
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>Адрес:
                                    352337, Краснодарский край, Усть-Лабинский р-н,<br/>
                                    Усть-Лабинск г, Агаркова ул, дом № 73
                                </div>
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>Телефон:
                                    +7-909-412-34-93
                                </div>
                                <div className={"text-white text-base font-semibold font-['Inter'] uppercase"}>e-mail:
                                    iovcharenco@rambler.ru
                                </div>
                                <img className="pt-4" src="/payments/logo1h.png" alt=""/>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <div className="text-white text-sm font-normal font-['Inter'] leading-snug flex flex-row gap-2 self-start">
                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g id="copyright_FILL0_wght400_GRAD0_opsz24 2">
                        <path id="Vector"
                              d="M6.66659 11.223H9.33325C9.52214 11.223 9.68047 11.1591 9.80825 11.0313C9.93603 10.9035 9.99992 10.7452 9.99992 10.5563V9.22298H8.66659V9.88965H7.33325V7.22298H8.66659V7.88965H9.99992V6.55632C9.99992 6.36743 9.93603 6.20909 9.80825 6.08132C9.68047 5.95354 9.52214 5.88965 9.33325 5.88965H6.66659C6.4777 5.88965 6.31936 5.95354 6.19159 6.08132C6.06381 6.20909 5.99992 6.36743 5.99992 6.55632V10.5563C5.99992 10.7452 6.06381 10.9035 6.19159 11.0313C6.31936 11.1591 6.4777 11.223 6.66659 11.223ZM7.99992 15.223C7.0777 15.223 6.21103 15.048 5.39992 14.698C4.58881 14.348 3.88325 13.873 3.28325 13.273C2.68325 12.673 2.20825 11.9674 1.85825 11.1563C1.50825 10.3452 1.33325 9.47854 1.33325 8.55632C1.33325 7.63409 1.50825 6.76743 1.85825 5.95632C2.20825 5.1452 2.68325 4.43965 3.28325 3.83965C3.88325 3.23965 4.58881 2.76465 5.39992 2.41465C6.21103 2.06465 7.0777 1.88965 7.99992 1.88965C8.92214 1.88965 9.78881 2.06465 10.5999 2.41465C11.411 2.76465 12.1166 3.23965 12.7166 3.83965C13.3166 4.43965 13.7916 5.1452 14.1416 5.95632C14.4916 6.76743 14.6666 7.63409 14.6666 8.55632C14.6666 9.47854 14.4916 10.3452 14.1416 11.1563C13.7916 11.9674 13.3166 12.673 12.7166 13.273C12.1166 13.873 11.411 14.348 10.5999 14.698C9.78881 15.048 8.92214 15.223 7.99992 15.223ZM7.99992 13.8896C9.48881 13.8896 10.7499 13.373 11.7833 12.3396C12.8166 11.3063 13.3333 10.0452 13.3333 8.55632C13.3333 7.06743 12.8166 5.80632 11.7833 4.77298C10.7499 3.73965 9.48881 3.22298 7.99992 3.22298C6.51103 3.22298 5.24992 3.73965 4.21659 4.77298C3.18325 5.80632 2.66659 7.06743 2.66659 8.55632C2.66659 10.0452 3.18325 11.3063 4.21659 12.3396C5.24992 13.373 6.51103 13.8896 7.99992 13.8896Z"
                              fill="white"/>
                    </g>
                </svg>
                BrainSkill, 2024
            </div>
        </div>
    </>
}