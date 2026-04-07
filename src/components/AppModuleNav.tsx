"use client";

import {
  type MobileModuleDefinition,
  type MobileModuleKey,
} from "@/lib/mobile-modules";

interface AppModuleNavProps {
  modules: MobileModuleDefinition[];
  activeModule: MobileModuleKey;
  onChange: (module: MobileModuleKey) => void;
}

export default function AppModuleNav({
  modules,
  activeModule,
  onChange,
}: AppModuleNavProps) {
  return (
    <>
      <div className="hidden gap-2 lg:flex">
        {modules.map((module) => {
          const active = module.key === activeModule;

          return (
            <button
              key={module.key}
              type="button"
              disabled={!module.available}
              onClick={() => module.available && onChange(module.key)}
              className={`flex min-w-[132px] flex-col rounded-[24px] border px-4 py-4 text-left transition ${
                active
                  ? "border-[#7DD3C7]/35 bg-[#12324C]/85"
                  : "border-white/10 bg-white/5"
              } ${module.available ? "hover:border-white/20" : "opacity-45"}`}
            >
              <span className="text-sm font-semibold text-[#FFF7E8]">
                {module.shortLabel}
              </span>
              <span className="mt-2 text-xs leading-5 text-[#D6E4F0]/62">
                {module.description}
              </span>
            </button>
          );
        })}
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#06101C]/94 px-3 py-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-2">
          {modules.map((module) => {
            const active = module.key === activeModule;

            return (
              <button
                key={module.key}
                type="button"
                disabled={!module.available}
                onClick={() => module.available && onChange(module.key)}
                className={`flex min-w-0 flex-1 flex-col items-center justify-center rounded-2xl px-2 py-2 text-center transition ${
                  active
                    ? "bg-[#12324C] text-[#FFF7E8]"
                    : "text-[#D6E4F0]/58"
                } ${module.available ? "" : "opacity-40"}`}
              >
                <span className="text-xs font-semibold">{module.shortLabel}</span>
                <span className="mt-1 text-[11px]">
                  {module.available ? "已解锁" : "待解锁"}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
