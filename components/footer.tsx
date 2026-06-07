'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react';
import { useClinic } from '@/context/clinic-context';

export function Footer() {
  const { info } = useClinic();
  return (
    <footer className="border-t border-white/5 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="SWISSDENT by AQS" className="h-10 w-auto" />
            </Link>
            <p className="text-sm text-white/40 font-light leading-relaxed mb-6">
              {info.description}
            </p>
            <div className="flex gap-3">
              <a
                href={info.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-brand-silver hover:bg-brand-red hover:text-white transition-all duration-300"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.664 10.984h-2.414v5.703h-2.375v-5.703h-1.25v-2.047h1.25V10.53c0-1.289.609-3.359 3.359-3.359l2.461.008v2.375h-1.797c-.289 0-.703.145-.703.758v1.625h2.484l-.515 2.047z"/></svg>
              </a>
              <a
                href={`https://${info.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-brand-silver hover:bg-brand-red hover:text-white transition-all duration-300"
              >
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-heading font-semibold tracking-wider text-white uppercase">Xidmətlər</h3>
            <ul className="space-y-2.5 text-sm text-white/40 font-light">
              <li className="hover:text-brand-red transition-colors cursor-pointer">Diş İmplantları</li>
              <li className="hover:text-brand-red transition-colors cursor-pointer">Ortodontiya</li>
              <li className="hover:text-brand-red transition-colors cursor-pointer">Diş Ağardılması</li>
              <li className="hover:text-brand-red transition-colors cursor-pointer">Vineerlər</li>
              <li className="hover:text-brand-red transition-colors cursor-pointer">Uşaq Stomatologiyası</li>
              <li className="hover:text-brand-red transition-colors cursor-pointer">Cərrahiyyə</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-heading font-semibold tracking-wider text-white uppercase">Əlaqə</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5 text-white/40">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <span className="font-light">{info.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-red" />
                <div className="flex flex-col text-white/40 font-light">
                  <a href={`tel:*3200`} className="hover:text-brand-red transition-colors"><span className="text-white font-semibold">*3200</span> (Qaynar xətt)</a>
                  <a href={`tel:${info.phone}`} className="hover:text-brand-red transition-colors">{info.phoneDisplay}</a>
                  <a href={`tel:${info.phoneAlt}`} className="hover:text-brand-red transition-colors">{info.phoneAltDisplay}</a>
                </div>
              </li>
              <li>
                <a href={`mailto:${info.email}`} className="flex items-center gap-2.5 text-white/40 hover:text-brand-red transition-colors font-light">
                  <Mail className="h-4 w-4 shrink-0 text-brand-red" />
                  <span>{info.email}</span>
                </a>
              </li>
              <li>
                <a href={`https://${info.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-white/40 hover:text-brand-red transition-colors font-light">
                  <Globe className="h-4 w-4 shrink-0 text-brand-red" />
                  <span>{info.website}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-white/40 font-light">
                <Clock className="h-4 w-4 shrink-0 text-brand-red" />
                <span>{info.workingHours}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-heading font-semibold tracking-wider text-white uppercase">İş Saatları</h3>
            <div className="space-y-2.5 text-sm text-white/40 font-light">
              <div className="flex justify-between">
                  <span>Bazar ertəsi - Cümə</span>
                <span className="text-white/70">09:00 - 20:00</span>
              </div>
              <div className="flex justify-between">
                  <span>Şənbə</span>
                <span className="text-white/70">09:00 - 20:00</span>
              </div>
              <div className="flex justify-between">
                  <span>Bazar</span>
                  <span className="text-brand-red">Bağlıdır</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5">
              <p className="text-xs text-white/20 font-light">
                Premium Stomatologiya • SWISSDENT Standartları • Since 2016
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-sm text-white/20 font-light">
            &copy; {new Date().getFullYear()} SWISSDENT by AQS. Bütün hüquqlar qorunur.
          </p>
        </div>
      </div>
    </footer>
  );
}
