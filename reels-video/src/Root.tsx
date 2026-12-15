import { Composition, Folder, Still } from "remotion";
import { Montage } from "./montage/Montage";
import { JourneyCover } from "./journey/Cover";
import { Journey } from "./journey/Journey";
import { Agents, AGENTS_DURATION } from "./agents/Agents";
import { FLAT_DURATION, FlatDemo } from "./flat/FlatDemo";
import { Toi, TOI_DURATION } from "./toi/Toi";
import { Lift, LIFT_DURATION } from "./lift/Lift";
import { Qambar, QAMBAR_DURATION } from "./qambar/Qambar";
import { Tizim, TIZIM_DURATION, TIZIM_FPS } from "./tizim/Tizim";
import { Iz, IZ_DURATION, IZ_FPS } from "./iz/Iz";
import { Drive, DRIVE_DURATION, DRIVE_FPS } from "./drive/Drive";
import { Ru, RU_DURATION, RU_FPS, RuCover } from "./ru/Ru";
import { Batyr, BATYR_DURATION, BATYR_FPS } from "./batyr/Batyr";
import { Sozder, SOZ_DURATION, SOZ_FPS } from "./sozder/Sozder";
import { AjyrasuCover } from "./ajyrasu/Cover";
import { AjyrasuHook, AJ_DURATION, AJ_FPS } from "./ajyrasu/Hook";
import { Stavka, ST_DURATION, ST_FPS } from "./stavka/Stavka";
import { StavkaCover } from "./stavka/Cover";
import { calculateLessonMetadata, LessonVideo } from "./lesson/Lesson";
import prompt101 from "./lesson/lessons/prompt-101.json";
import videoPrompt from "./lesson/lessons/video-prompt.json";
import { Lesson as LessonData } from "./lesson/types";
import { ReelsVideo } from "./ReelsVideo";
import { Witness } from "./witness/Witness";
import { CtaScene } from "./scenes/CtaScene";
import { HookScene } from "./scenes/HookScene";
import { PointScene } from "./scenes/PointScene";
import { ChatScene } from "./story/ChatScene";
import { EditScene } from "./story/EditScene";
import { Finale } from "./story/Finale";
import { GitScene } from "./story/GitScene";
import { Prologue } from "./story/Prologue";
import { Story } from "./story/Story";

// Reels / Shorts / TikTok: 1080×1920, 30 fps.
// Длительность основного ролика: 75 + 90×3 + 90 − 12×4 (переходы) = 387 кадров ≈ 12.9 c
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Reels-Scenes">
        <Composition
          id="Hook"
          component={HookScene}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={75}
        />
        <Composition
          id="Point"
          component={PointScene}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={90}
          defaultProps={{
            number: 1,
            title: "Нет хука",
            text: "Первые 2 секунды решают всё. Начинай с вопроса или сильного заявления.",
            color: "#ff3d6e",
          }}
        />
        <Composition
          id="CTA"
          component={CtaScene}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={90}
        />
      </Folder>
      <Composition
        id="Reels"
        component={ReelsVideo}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={387}
      />
      {/* Монтаж из двух клипов: 60 + (68+75+48) + (52+60+75) − 6 − 14 = 418 кадров ≈ 13.9 с */}
      <Composition
        id="Montage"
        component={Montage}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={418}
      />
      <Folder name="Story-Scenes">
        <Composition
          id="Prologue"
          component={Prologue}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={120}
        />
        <Composition
          id="EpisodeChat"
          component={ChatScene}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={165}
        />
        <Composition
          id="EpisodeGit"
          component={GitScene}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={225}
        />
        <Composition
          id="EpisodeEdit"
          component={EditScene}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={250}
        />
        <Composition
          id="Finale"
          component={Finale}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={150}
        />
      </Folder>
      {/* Трейлер «Монтаж с Claude»: 120 + 165 + 225 + 250 + 150 − 4 × 10 = 870 кадров ≈ 29 с */}
      <Composition
        id="Story"
        component={Story}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={870}
        defaultProps={{ lang: "ru" }}
      />
      {/* Казахская версия трейлера */}
      <Composition
        id="StoryKZ"
        component={Story}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={870}
        defaultProps={{ lang: "kk" }}
      />
      {/* «Уақыт» — путь от первого фото до готовых работ: 2050 кадров ≈ 68 с */}
      <Composition
        id="Journey"
        component={Journey}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={2050}
      />
      {/* Обложка Reels «Уақыт» */}
      <Still
        id="JourneyCover"
        component={JourneyCover}
        width={1080}
        height={1920}
      />
      {/* «Уақыт куәлары: 1906–1916» — архивный документальный монтаж, 1589 кадров ≈ 53 с */}
      <Composition
        id="Witness"
        component={Witness}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={1589}
      />
      {/* «Агенттер» — казахская версия ролика @kireev.voice, пиксель-арт */}
      <Composition
        id="Agents"
        component={Agents}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={AGENTS_DURATION}
      />
      {/* 2D flat демо: персонажи нарисованы кодом (SVG) */}
      <Composition
        id="FlatDemo"
        component={FlatDemo}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={FLAT_DURATION}
      />
      {/* «Агенттер той жасайды» — 2D flat, полный ролик */}
      <Composition
        id="Toi"
        component={Toi}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={TOI_DURATION}
      />
      {/* Видео-уроки: один JSON = один урок; длительность считается по озвучке */}
      <Folder name="Lessons">
        <Composition
          id="Lesson-prompt-101"
          component={LessonVideo}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={300}
          defaultProps={{ lesson: prompt101 as LessonData }}
          calculateMetadata={calculateLessonMetadata}
        />
        <Composition
          id="Lesson-video-prompt"
          component={LessonVideo}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={300}
          defaultProps={{ lesson: videoPrompt as LessonData }}
          calculateMetadata={calculateLessonMetadata}
        />
      </Folder>
      {/* «Лифт» — вирусный перемонтаж ролика про отражение */}
      <Composition
        id="Lift"
        component={Lift}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={LIFT_DURATION}
      />
      {/* «Қамбар Ата» дүкені — motion-графика поверх прохода по магазину */}
      <Composition
        id="Qambar"
        component={Qambar}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={QAMBAR_DURATION}
      />
      {/* «Уақыт куәлары: 1916. Тізім» — 16:9, поясняющие надписи */}
      <Composition
        id="Tizim"
        component={Tizim}
        width={1280}
        height={720}
        fps={TIZIM_FPS}
        durationInFrames={TIZIM_DURATION}
      />
      {/* «Із» — хук с оборванной фразой + субтитры */}
      <Composition
        id="Iz"
        component={Iz}
        width={1280}
        height={720}
        fps={IZ_FPS}
        durationInFrames={IZ_DURATION}
      />
      {/* «Анашым» — ночная трасса, хук с фарами, звонок маме */}
      <Composition
        id="Drive"
        component={Drive}
        width={1280}
        height={720}
        fps={DRIVE_FPS}
        durationInFrames={DRIVE_DURATION}
      />
      {/* «Қазақтың рулары» — 2D-анимация, 9:16 */}
      <Composition
        id="Ru"
        component={Ru}
        width={1080}
        height={1920}
        fps={RU_FPS}
        durationInFrames={RU_DURATION}
      />
      <Still id="RuCover" component={RuCover} width={1080} height={1920} />
      {/* «Кішкентай батыр» — смешной монтаж домашнего видео */}
      <Composition
        id="Batyr"
        component={Batyr}
        width={1080}
        height={1920}
        fps={BATYR_FPS}
        durationInFrames={BATYR_DURATION}
      />
      {/* «Аудармасы жоқ 5 қазақ сөзі» — без генераций, на ассетах «Қазақтың рулары» */}
      <Composition
        id="Sozder"
        component={Sozder}
        width={1080}
        height={1920}
        fps={SOZ_FPS}
        durationInFrames={SOZ_DURATION}
      />
      {/* Обложки «Ажырасу. 2-бөлім» */}
      <Composition id="AjyrasuHook" component={AjyrasuHook} width={1280} height={720} fps={AJ_FPS} durationInFrames={AJ_DURATION} />
      <Composition id="Stavka" component={Stavka} width={1280} height={720} fps={ST_FPS} durationInFrames={ST_DURATION} />
      <Still id="StavkaCover" component={StavkaCover} width={1080} height={1920} defaultProps={{ vertical: true }} />
      <Still id="StavkaCoverWide" component={StavkaCover} width={1280} height={720} defaultProps={{ vertical: false }} />
      <Still id="AjyrasuCover" component={AjyrasuCover} width={1080} height={1920} defaultProps={{ vertical: true }} />
      <Still id="AjyrasuCoverWide" component={AjyrasuCover} width={1280} height={720} defaultProps={{ vertical: false }} />
    </>
  );
};
