import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

const Carousel = ({ images = [] }) => {
    const mediaItems = Array.isArray(images) ? images : [];

    if (mediaItems.length === 0) {
        return (
            <div className="flex h-full items-center justify-center bg-slate-100 text-sm text-slate-500">
                No images available
            </div>
        );
    }
    return (
            <Swiper
                direction="vertical"
                slidesPerView={1}
                spaceBetween={30}
                mousewheel
                pagination={{ clickable: true }}
                modules={[Mousewheel, Pagination]}
                className="mySwiper h-full w-full"
            >
                {mediaItems.map((elem, idx) => {
                    const extension = elem.split(/[?#]/)[0].split('.').pop()?.toLowerCase();
                    let mediaElement;

                    if (["jpg", "jpeg", "png", "webp", "gif", "avif"].includes(extension)) {
                        mediaElement = (
                            <img
                                src={elem}
                                className="block h-full w-full object-cover"
                                alt="Project media"
                            />
                        );
                    } else if (extension === "mp4") {
                        mediaElement = (
                            <video controls playsInline className="block h-full w-full object-cover">
                                <source src={elem} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        );
                    } else {
                        return null;
                    }

                    return (
                        <SwiperSlide key={`${elem}-${idx}`}>
                            {mediaElement}
                        </SwiperSlide>
                    );
                })}
            </Swiper>
    );
};

export default Carousel;
