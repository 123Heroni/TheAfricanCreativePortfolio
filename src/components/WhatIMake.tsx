import { useEffect, useState, type PointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { services, uiCopy, type ServiceItem } from '../content';
import { computeHoverCardPosition, formatFocalPosition } from '../utils/programme';
import {
  Unveil,
  VIEWPORT_ONCE,
  sequenceContainer,
  sequenceItem,
} from './Unveil';

const CARD_WIDTH = 268;
const CARD_HEIGHT = 272;

export function WhatIMake() {
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 210, damping: 20, mass: 0.72 });
  const springY = useSpring(rawY, { stiffness: 210, damping: 20, mass: 0.72 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => {
      setCanHover(mq.matches);
      if (!mq.matches) {
        setActiveService(null);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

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

  return (
    <section aria-labelledby="make-h" className="jx-make">
      <div className="jx-make__grid">
        <Unveil className="jx-make__left">
          <h2 id="make-h" className="jx-make__h2">
            {uiCopy.whatIMakeHeading}{' '}
            <span style={{ color: '#FF2D87' }}>
              {uiCopy.whatIMakeAccent}
            </span>
          </h2>
          <p className="jx-make__lead">{uiCopy.whatIMakeLead}</p>
        </Unveil>

        <motion.ul
          className="jx-make__list"
          variants={sequenceContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          onPointerLeave={handleListLeave}
        >
          {services.map((service) => (
            <motion.li
              key={service.number}
              className={`svc ${service.colorClass}`}
              variants={sequenceItem}
              onPointerEnter={(event) => handleRowEnter(service, event)}
              onPointerMove={handleRowMove}
            >
              <span className="svc__num">{service.number}</span>
              <div className="svc__body">
                <h3 className="svc__title">{service.title}</h3>
                <p className="svcline">{service.line}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <Unveil delay={0.12}>
        <p className="jx-make__quote">{uiCopy.processCaption}</p>
      </Unveil>

      <AnimatePresence>
        {canHover && activeService && (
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
            <motion.div
              className="jx-hover-polaroid__card"
              style={{
                boxShadow: `10px 10px 0 ${activeService.shadowColor}`,
              }}
              animate={shouldReduceMotion ? { y: 0 } : { y: [0, -7, 0] }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 2.3, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              <div className="jx-hover-polaroid__photo">
                <img
                  src={activeService.preview.src}
                  alt=""
                  width={activeService.preview.width}
                  height={activeService.preview.height}
                  style={{
                    objectPosition: formatFocalPosition(
                      activeService.preview.focal,
                    ),
                  }}
                />
              </div>
              <p className="jx-hover-polaroid__caption">
                {activeService.caption}
              </p>
              <motion.span
                className="jx-hover-polaroid__sticker"
                style={{ background: activeService.stickerBg }}
                animate={
                  shouldReduceMotion
                    ? { rotate: -6 }
                    : { rotate: [-7, 5, -7] }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                {activeService.sticker}
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
