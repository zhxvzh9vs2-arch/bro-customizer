export default function BroCustomizerMVP() {
  const steps = [
    "Стиль игры",
    "Параметры",
    "Дизайн",
    "Оформление",
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold tracking-widest">BRO</h1>
            <p className="text-xs text-white/50">Custom Hockey Stick MVP</p>
          </div>

          <button className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:bg-white hover:text-black">
            Подобрать клюшку
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:items-center">
        <div>
          <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
            Индивидуальная сборка под стиль игры
          </div>

          <h2 className="max-w-xl text-4xl font-black leading-tight md:text-6xl">
            Клюшка под твой стиль игры
          </h2>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70 md:text-lg">
            Подбираем параметры и собираем хоккейную клюшку индивидуально под твою игру.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-2xl bg-white px-6 py-4 font-semibold text-black transition hover:opacity-90">
              Быстрый подбор
            </button>

            <button className="rounded-2xl border border-white/20 px-6 py-4 font-semibold transition hover:bg-white hover:text-black">
              Полный кастом
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/50">
            <div>✔ Усиленная конструкция</div>
            <div>✔ Подбор под игрока</div>
            <div>✔ Быстрая отправка</div>
          </div>
        </div>

        {/* Preview */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-zinc-900 to-black p-6 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_50%)]" />

          <div className="relative flex h-[520px] items-center justify-center">
            <div className="absolute h-[430px] w-[28px] rounded-full bg-white shadow-[0_0_40px_rgba(255,255,255,0.4)]" />

            <div className="absolute bottom-14 left-1/2 h-[180px] w-[180px] -translate-x-1/2 rounded-full border border-white/10 bg-white/5 blur-2xl" />

            <div className="absolute bottom-20 text-center">
              <div className="text-xs uppercase tracking-[0.35em] text-white/40">
                BRO CUSTOM
              </div>
              <div className="mt-2 text-2xl font-bold">SNIPER EDITION</div>
            </div>
          </div>
        </div>
      </section>

      {/* Step Flow */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step}
              className="rounded-3xl border border-white/10 bg-white/5 p-5"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black font-bold">
                {index + 1}
              </div>

              <div className="text-lg font-semibold">{step}</div>

              <p className="mt-2 text-sm leading-relaxed text-white/50">
                Простой и понятный шаг без сложных технических терминов.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Pick */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 md:p-10">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-white/40">
                QUICK PICK
              </div>
              <h3 className="mt-2 text-3xl font-black">
                Подбор за 1 минуту
              </h3>
            </div>

            <div className="hidden rounded-full border border-white/10 px-4 py-2 text-sm text-white/50 md:block">
              MVP Flow
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Позиция",
                items: ["Нападающий", "Защитник", "Универсал"],
              },
              {
                title: "Стиль игры",
                items: ["Быстрый бросок", "Силовая игра", "Контроль"],
              },
              {
                title: "Уровень",
                items: ["Любитель", "Полупрофи", "Профи"],
              },
            ].map((block) => (
              <div
                key={block.title}
                className="rounded-3xl border border-white/10 bg-black/40 p-5"
              >
                <div className="mb-4 text-lg font-semibold">{block.title}</div>

                <div className="space-y-3">
                  {block.items.map((item) => (
                    <button
                      key={item}
                      className="w-full rounded-2xl border border-white/10 px-4 py-3 text-left text-sm transition hover:border-white hover:bg-white hover:text-black"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-black p-6">
            <div className="text-sm uppercase tracking-[0.3em] text-white/40">
              Рекомендация
            </div>

            <div className="mt-3 text-2xl font-black">
              BRO SNIPER 85 FLEX
            </div>

            <p className="mt-3 max-w-2xl text-white/60">
              Этот вариант подойдёт для быстрого кистевого броска и более лёгкого контроля шайбы.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button className="rounded-2xl bg-white px-6 py-4 font-semibold text-black transition hover:opacity-90">
                Оформить свою клюшку
              </button>

              <button className="rounded-2xl border border-white/20 px-6 py-4 font-semibold transition hover:bg-white hover:text-black">
                Изменить дизайн
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Presets */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.3em] text-white/40">
              Presets
            </div>
            <h3 className="mt-2 text-3xl font-black">Готовые сборки</h3>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {[
            "Для снайпера",
            "Для защитника",
            "Универсал",
            "PRO Setup",
          ].map((preset) => (
            <div
              key={preset}
              className="group rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-white/30"
            >
              <div className="mb-10 h-36 rounded-2xl bg-gradient-to-b from-zinc-800 to-black" />

              <div className="text-lg font-semibold">{preset}</div>

              <p className="mt-2 text-sm text-white/50">
                Готовая конфигурация под определённый стиль игры.
              </p>

              <button className="mt-5 rounded-xl border border-white/10 px-4 py-2 text-sm transition hover:bg-white hover:text-black">
                Выбрать
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 md:p-10">
          <div className="text-sm uppercase tracking-[0.3em] text-white/40">
            Отзывы
          </div>

          <h3 className="mt-2 text-3xl font-black">
            Игроки о BRO
          </h3>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              "Бросок стал быстрее, клюшка ощущается намного комфортнее.",
              "Очень понравился баланс и контроль шайбы.",
              "Не ожидал, что кастом настолько меняет ощущения в игре.",
            ].map((review, index) => (
              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-black/40 p-5"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-2 w-2 rounded-full bg-white"
                    />
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-white/70">
                  {review}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-[40px] border border-white/10 bg-gradient-to-b from-zinc-900 to-black p-10 text-center">
          <div className="text-sm uppercase tracking-[0.3em] text-white/40">
            BRO CUSTOM
          </div>

          <h3 className="mx-auto mt-4 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            Создай клюшку под себя
          </h3>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
            Индивидуальная сборка, подбор параметров и дизайн под твой стиль игры.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="rounded-2xl bg-white px-8 py-4 font-semibold text-black transition hover:opacity-90">
              Начать сборку
            </button>

            <button className="rounded-2xl border border-white/20 px-8 py-4 font-semibold transition hover:bg-white hover:text-black">
              Получить помощь
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
