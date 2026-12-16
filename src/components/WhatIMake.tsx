import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { services, uiCopy, type ServiceItem } from '../content';
import {
  computeHoverCardPosition,
  formatFocalPosition,
  getTapPeekLabel,
  toggleTouchServiceNumber,
} from '../utils/programme';
import {
  CINEMA_EASE,
  HeadingSlide,
  Unveil,
  VIEWPORT_ONCE,
  sequenceContainer,
  tiltedRowItem,
} from './Unveil';

const CARD_WIDTH = 268;
const CARD_HEIGHT = 272;

export function WhatIMake() {
  const shouldReduceMotion = useReducedMotion();
  const [isExpanded, setIsExpanded] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [openTouchNumber, setOpenTouchNumber] = useState<string | null>(null);
  const hoverVideoRef = useRef<HTMLVideoElement | null>(null);
  const touchVideoRef = useRef<HTMLVideoElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 210, damping: 20, mass: 0.72 });
  const springY = useSpring(rawY, { stiffness: 210, damping: 20, mass: 0.72 });

  useEffect(() => {
    const mq = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 761px)',
    );
    const sync = () => {
      setCanHover(mq.matches);
      if (mq.matches) {
        setOpenTouchNumber(null);
      } else {
        setActiveService(null);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const videoEl = hoverVideoRef.current;
    if (!videoEl || !activeService?.previewVideo) return;
    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.currentTime = 0;
    void videoEl.play().catch(() => {});
  }, [activeService?.number, activeService?.previewVideo?.src]);

  useEffect(() => {
    const videoEl = touchVideoRef.current;
    if (!videoEl || !openTouchNumber) return;
    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.currentTime = 0;
    void videoEl.play().catch(() => {});
  }, [openTouchNumber]);

  const handleToggleExpanded = () => {
    setIsExpanded((prev) => {
      if (prev) {
        setActiveService(null);
        setOpenTouchNumber(null);
      }
      return !prev;
    });
  };

  const syncPointerPosition = (
    clientX: number,
    clientY: number,
    jumpImmediately: boolean,
  ) => {
    const pos = computeHoverCardPosition(
      clientX,
      clientY,
      window.innerWidth,
      window.innerHeight,
      CARD_WIDTH,
      CARD_HEIGHT,
    );
    if (jumpImmediately || shouldReduceMotion) {
      rawX.jump(pos.x);
      rawY.jump(pos.y);
      springX.jump(pos.x);
      springY.jump(pos.y);
      return;
    }
    rawX.set(pos.x);
    rawY.set(pos.y);
  };

  const handleRowEnter = (
    service: ServiceItem,
    event: PointerEvent<HTMLLIElement>,
  ) => {
    if (!canHover || event.pointerType === 'touch') return;
    const isFreshAppearance = activeService === null;
    syncPointerPosition(event.clientX, event.clientY, isFreshAppearance);
    setActiveService(service);
  };

  const handleRowMove = (event: PointerEvent<HTMLLIElement>) => {
    if (!canHover || event.pointerType === 'touch') return;
    syncPointerPosition(event.clientX, event.clientY, false);
  };

  const handleListLeave = () => {
    setActiveService(null);
  };

  const renderCardFace = (
    service: ServiceItem,
    videoRef: React.RefObject<HTMLVideoElement | null>,
  ) => (
    <motion.div
      className="jx-hover-polaroid__card"
      style={{
        boxShadow: `10px 10px 0 ${service.shadowColor}`,
      }}
      animate={shouldReduceMotion ? { y: 0 } : { y: [0, -7, 0] }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 2.3, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      <div className="jx-hover-polaroid__photo">
        {service.previewVideo ? (
          <video
            key={service.previewVideo.src}
            ref={videoRef}
            src={service.previewVideo.src}
            poster={service.previewVideo.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            width={service.preview.width}
            height={service.preview.height}
            style={{
              objectPosition: formatFocalPosition(service.preview.focal),
            }}
          />
        ) : (
          <img
            src={service.preview.src}
            alt=""
            width={service.preview.width}
            height={service.preview.height}
            style={{
              objectPosition: formatFocalPosition(service.preview.focal),
            }}
          />
        )}
      </div>
      <p className="jx-hover-polaroid__caption">{service.caption}</p>
      <motion.span
        className="jx-hover-polaroid__sticker"
        style={{ background: service.stickerBg }}
        animate={shouldReduceMotion ? { rotate: -6 } : { rotate: [-7, 5, -7] }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {service.sticker}
      </motion.span>
    </motion.div>
  );

  return (
    <section aria-labelledby="make-h" className="jx-make">
      <div className="jx-make__card">
        <div className="jx-make__card-head">
          <div className="jx-make__intro">
            <HeadingSlide>
              <h2 id="make-h" className="jx-make__h2">
                {uiCopy.whatIMakeHeading}{' '}
                <span style={{ color: '#FF2D87' }}>
                  {uiCopy.whatIMakeAccent}
                </span>
              </h2>
            </HeadingSlide>
            <Unveil delay={0.08}>
              <p className="jx-make__quote">{uiCopy.processCaption}</p>
            </Unveil>
          </div>

          <button
            type="button"
            className="btn btn--yellow jx-make__toggle"
            aria-expanded={isExpanded}
            aria-controls="jx-make-services-panel"
            onClick={handleToggleExpanded}
          >
            <span>
              {isExpanded
                ? uiCopy.whatIMakeToggleClose
                : uiCopy.whatIMakeToggleOpen}
            </span>
            <ChevronDown
              size={20}
              aria-hidden="true"
              className={
                isExpanded
                  ? 'jx-make__chevron jx-make__chevron--open'
                  : 'jx-make__chevron'
              }
            />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id="jx-make-services-panel"
              className="jx-make__drawer"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, height: 'auto' }
                  : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: 'auto' }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.35, ease: CINEMA_EASE }
              }
            >
              <p className="jx-make__lead">{uiCopy.whatIMakeLead}</p>

              <motion.ul
                className="jx-make__list"
                variants={sequenceContainer}
                initial={shouldReduceMotion ? false : 'hidden'}
                animate="visible"
                viewport={VIEWPORT_ONCE}
                onPointerLeave={handleListLeave}
              >
                {services.map((service) => {
                  const isTouchOpen =
                    !canHover && openTouchNumber === service.number;
                  return (
                    <motion.li
                      key={service.number}
                      className={`svc ${service.colorClass}${isTouchOpen ? ' svc--open' : ''}`}
                      variants={tiltedRowItem}
                      onPointerEnter={(event) => handleRowEnter(service, event)}
                      onPointerMove={handleRowMove}
                    >
                      {canHover ? (
                        <>
                          <span className="svc__num">{service.number}</span>
                          <div className="svc__body">
                            <h3 className="svc__title">{service.title}</h3>
                            <p className="svcline">{service.line}</p>
                          </div>
                        </>
                      ) : (
                        <div className="svc__touch-wrap">
                          <button
                            type="button"
                            className="svc__tap-trigger"
                            aria-expanded={isTouchOpen}
                            onClick={() =>
                              setOpenTouchNumber((curr) =>
                                toggleTouchServiceNumber(curr, service.number),
                              )
                            }
                          >
                            <span className="svc__num">{service.number}</span>
                            <span className="svc__body">
                              <span className="svc__title svc__title--block">
                                {service.title}
                              </span>
                              <span className="svcline svcline--block">
                                {service.line}
                              </span>
                              <span className="svc__peek-hint">
                                {getTapPeekLabel(isTouchOpen)}
                              </span>
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isTouchOpen && (
                              <motion.div
                                key={`touch-card-${service.number}`}
                                className="jx-touch-polaroid"
                                initial={
                                  shouldReduceMotion
                                    ? {
                                        opacity: 1,
                                        scale: 1,
                                        rotate: service.tilt,
                                      }
                                    : {
                                        opacity: 0,
                                        scale: 0.72,
                                        rotate: service.tilt - 16,
                                        y: -10,
                                      }
                                }
                                animate={{
                                  opacity: 1,
                                  scale: 1,
                                  rotate: service.tilt,
                                  y: 0,
                                }}
                                exit={
                                  shouldReduceMotion
                                    ? { opacity: 0 }
                                    : {
                                        opacity: 0,
                                        scale: 0.86,
                                        y: -6,
                                        transition: {
                                          duration: 0.16,
                                          ease: CINEMA_EASE,
                                        },
                                      }
                                }
                                transition={
                                  shouldReduceMotion
                                    ? { duration: 0 }
                                    : {
                                        type: 'spring',
                                        stiffness: 320,
                                        damping: 18,
                                      }
                                }
                              >
                                {renderCardFace(service, touchVideoRef)}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </motion.li>
                  );
                })}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isExpanded && canHover && activeService && (
          <motion.div
            key={activeService.number}
            aria-hidden="true"
            className="jx-hover-polaroid"
            style={{
              x: shouldReduceMotion ? rawX : springX,
              y: shouldReduceMotion ? rawY : springY,
            }}
            initial={
              shouldReduceMotion
                ? { opacity: 1, scale: 1, rotate: activeService.tilt }
                : { opacity: 0, scale: 0.78, rotate: activeService.tilt - 6 }
            }
            animate={{
              opacity: 1,
              scale: 1,
              rotate: activeService.tilt,
            }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.84, transition: { duration: 0.14 } }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 360, damping: 18 }
            }
          >
            {renderCardFace(activeService, hoverVideoRef)}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
