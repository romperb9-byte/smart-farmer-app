import type {
  CareTask,
  DiseaseInfo,
  FieldAlert,
  FieldSchedule,
  GrowthStagePlan,
  RiceField,
  RiceSeason,
  RiceVariety,
  SoilType,
} from '../types/rice';

import heroPaddyImg from '../assets/images/hero_cambodia_paddy_1795958778329.jpg';
import seedlingImg from '../assets/images/stage_seedling_rice_1795958777780.jpg';
import harvestGoldenImg from '../assets/images/stage_panicle_golden_1795958778696.jpg';
import diseaseBlastImg from '../assets/images/disease_leaf_blast_1795958780638.jpg';

export const APP_IMAGES = {
  heroPaddy: heroPaddyImg,
  seedling: seedlingImg,
  harvestGolden: harvestGoldenImg,
  diseaseBlast: diseaseBlastImg,
};

export const SEASON_LABELS: Record<RiceSeason, string> = {
  dry: 'ស្រូវប្រាំង',
  wet: 'ស្រូវវស្សា',
};

export const METHOD_LABELS = {
  broadcast: 'ស្រូវព្រោះ',
  transplant: 'ស្រូវស្ទូង',
} as const;

export const SOIL_TYPES: { id: SoilType; labelKh: string; adviceKh: string }[] = [
  {
    id: 'alluvial',
    labelKh: 'ដីល្បាប់ (តាមដងទន្លេ/បឹង)',
    adviceKh: 'ដីមានជីជាតិធម្មជាតិល្អ និងរក្សាសំណើមបានយូរ ប្រើជីអាសូតកម្រិតមធ្យម។',
  },
  {
    id: 'clay',
    labelKh: 'ដីឥដ្ឋ (ដីទំនាបកណ្ដាល)',
    adviceKh: 'រក្សាទឹកបានល្អ ត្រូវបង្ហូរទឹកសម្ងួតស្រែពាក់កណ្ដាលរដូវឱ្យឫសដកដង្ហើម។',
  },
  {
    id: 'sandy-loam',
    labelKh: 'ដីល្បាយខ្សាច់ (ទំនាបខ្ពស់)',
    adviceKh: 'ជ្រាបទឹកលឿន គួរបែងចែកការបាចជីជា ៣–៤ លើក និងបន្ថែមជីធម្មជាតិ។',
  },
  {
    id: 'sandy',
    labelKh: 'ដីខ្សាច់ (ខ្សោយជីជាតិ)',
    adviceKh: 'ឆាប់ស្ងួត និងបាត់បង់ជីលឿន ត្រូវការជីកំប៉ុស្តទ្រាប់បាត និងជីកាលីបន្ថែម។',
  },
  {
    id: 'acid-sulfate',
    labelKh: 'ដីជូរ / ដីប្រៃ (អាស៊ីត)',
    adviceKh: 'គួរបាចកំបោរកសិកម្ម និងលាងដីឱ្យស្អាតមុនព្រោះ ឬស្ទូង ដើម្បីការពារឫសស្រូវ។',
  },
];

export const SOIL_TYPE_LABELS: Record<SoilType, string> = {
  alluvial: 'ដីល្បាប់',
  clay: 'ដីឥដ្ឋ',
  'sandy-loam': 'ដីល្បាយខ្សាច់',
  sandy: 'ដីខ្សាច់',
  'acid-sulfate': 'ដីជូរ/ប្រៃ',
};

export const RICE_VARIETIES: RiceVariety[] = [
  {
    id: 'sen-kra-ob',
    nameKh: 'សែនក្រអូប',
    nameEn: 'Sen Kra Ob',
    season: 'dry',
    durationDays: 105,
    yieldRangeTonsPerHa: '4.5 – 6.0 តោន/ហិកតា',
    characteristics: 'ស្រូវក្រអូបស្រាល គ្រាប់វែងស្អាត តម្លៃទីផ្សារខ្ពស់ ពេញនិយមខ្លាំងសម្រាប់រដូវប្រាំង។',
  },
  {
    id: 'ir504',
    nameKh: 'អ៊ីអ៊ែរ ៥០៤ (IR504)',
    nameEn: 'IR50404',
    season: 'dry',
    durationDays: 90,
    yieldRangeTonsPerHa: '5.5 – 7.0 តោន/ហិកតា',
    characteristics: 'អាយុកាលខ្លី ឆាប់ប្រមូលផល ទិន្នផលខ្ពស់ ត្រូវការគ្រប់គ្រងមមាចត្នោត និងជំងឺផ្លែស្ងួត។',
  },
  {
    id: 'om5451',
    nameKh: 'អូអឹម ៥៤៥១ (OM5451)',
    nameEn: 'OM5451',
    season: 'dry',
    durationDays: 95,
    yieldRangeTonsPerHa: '5.0 – 6.5 តោន/ហិកតា',
    characteristics: 'ដើមរឹងមាំ មិនងាយដួល ធន់នឹងជំងឺផ្លែស្ងួតបានល្អ គុណភាពអង្ករល្អ។',
  },
  {
    id: 'chulsa',
    nameKh: 'ជលសា',
    nameEn: "Chul'sa",
    season: 'dry',
    durationDays: 100,
    yieldRangeTonsPerHa: '4.5 – 5.8 តោន/ហិកតា',
    characteristics: 'ពូជស្រូវស្រាល CARDI ធន់នឹងសត្វមមាចត្នោត និងសមស្របតាមតំបន់ស្រោចស្រព។',
  },
  {
    id: 'phka-rumduol',
    nameKh: 'ផ្ការំដួល',
    nameEn: 'Phka Rumduol',
    season: 'wet',
    durationDays: 135,
    yieldRangeTonsPerHa: '3.8 – 5.2 តោន/ហិកតា',
    characteristics: 'ស្រូវក្រអូបប្រណិតលំដាប់ពិភពលោក ប្រកាន់រដូវ ត្រូវការគ្រប់គ្រងជីអាសូតកុំឱ្យលើសកម្រិតដើម្បីកុំឱ្យដួលដើម។',
  },
  {
    id: 'phka-malis',
    nameKh: 'ផ្កាម្លិះ / ផ្ការមៀត',
    nameEn: 'Phka Malis / Romeat',
    season: 'wet',
    durationDays: 130,
    yieldRangeTonsPerHa: '3.6 – 4.8 តោន/ហិកតា',
    characteristics: 'ស្រូវវស្សាក្រអូបធម្មជាតិ គ្រាប់ស្រូវវែង ពេញនិយមសម្រាប់ដីស្រែទំនាបទឹកភ្លៀង។',
  },
  {
    id: 'riang-chey',
    nameKh: 'រាំងជ័យ',
    nameEn: 'Riang Chey',
    season: 'wet',
    durationDays: 140,
    yieldRangeTonsPerHa: '4.0 – 5.5 តោន/ហិកតា',
    characteristics: 'ស្រូវវស្សាកណ្ដាល ធន់នឹងភាពរាំងស្ងួតខ្លី និងដីខ្សាច់បានល្អ។',
  },
  {
    id: 'car15',
    nameKh: 'ខារ ១៥ (CAR15)',
    nameEn: 'CAR15',
    season: 'wet',
    durationDays: 125,
    yieldRangeTonsPerHa: '4.2 – 5.5 តោន/ហិកតា',
    characteristics: 'ស្រូវវស្សាទិន្នផលល្អ ធន់នឹងជំងឺរលាកស្លឹក និងទឹកលិចរយៈពេលខ្លី។',
  },
];

export const RICE_DISEASES: DiseaseInfo[] = [
  {
    id: 'rice-blast',
    nameKh: 'ជំងឺផ្លែស្ងួត / ប្លាស្ទិកស្លឹក និងកកួរ',
    nameEn: 'Rice Blast (Magnaporthe oryzae)',
    category: 'disease',
    seasons: ['dry', 'wet'],
    commonStages: ['បែកគុម្ពខ្លាំង', 'ផើម និងបង្កើតកួរ', 'ចេញផ្កា'],
    severity: 'high',
    summary: 'ជំងឺផ្សិតធ្ងន់ធ្ងរដែលធ្វើឱ្យស្លឹកមានស្នាមរាងគ្រាប់ភ្នែក និងអាចបណ្ដាលឱ្យកកួរស្ងួតស្កកបើមិនព្យាបាលទាន់ពេល។',
    symptoms: [
      'លើស្លឹកមានស្នាមអុចរាងគ្រាប់ភ្នែក (រាងពេជ្រ) កណ្ដាលពណ៌ប្រផេះ ហើយគែមពណ៌ត្នោតក្រមៅ',
      'ពេលធ្ងន់ធ្ងរ ស្នាមរាលដាលជាប់គ្នាធ្វើឱ្យស្លឹកខ្លោចដូចត្រូវភ្លើងឆេះ',
      'បើឆ្លងដល់កកួរ ធ្វើឱ្យកកួរស្ងួតពណ៌ត្នោត បាក់កួរ និងគ្រាប់ស្រូវស្កកទាំងស្រុង',
    ],
    causes: 'បណ្ដាលមកពីផ្សិតរីករាលដាលខ្លាំងពេលមានសំណើមខ្ពស់ ទឹកសន្សើមច្រើនពេលព្រឹក និងការដាក់ជីអ៊ុយរ៉េ (អាសូត) លើសកម្រិត។',
    treatment: [
      'ផ្អាកការដាក់ជីអ៊ុយរ៉េ (46-0-0) ភ្លាមៗ រហូតដល់ជំងឺធូរស្រាល',
      'រក្សាកម្រិតទឹកក្នុងស្រែឱ្យបាន ៣–៥ សង់ទីម៉ែត្រ ជៀសវាងដីស្រែស្ងួតហែងខ្លាំងពេលមានជំងឺ',
      'ប្រើថ្នាំកម្ចាត់ផ្សិតសមស្រប (ឧ. Tricyclazole ឬ Azoxystrobin) បាញ់ពេលព្រឹកព្រលឹម ឬល្ងាចត្រជាក់ តាមកម្រិតណែនាំលើសំបកថ្នាំ',
    ],
    prevention: [
      'កុំព្រោះពូជញឹកពេក និងបែងចែកការដាក់ជីអាសូតឱ្យត្រឹមត្រូវ ដោយបន្ថែមជីប៉ូតាស្យូម (0-0-60) ឱ្យរឹងដើម',
      'សម្អាតស្មៅតាមភ្លឺស្រែ និងកុំទុកចំបើងមានជំងឺនៅក្នុងស្រែ',
    ],
    referenceImage: APP_IMAGES.diseaseBlast,
  },
  {
    id: 'brown-planthopper',
    nameKh: 'សត្វមមាចត្នោត',
    nameEn: 'Brown Planthopper (Nilaparvata lugens)',
    category: 'pest',
    seasons: ['dry', 'wet'],
    commonStages: ['បែកគុម្ពខ្លាំង', 'ផើម និងបង្កើតកួរ', 'ចេញផ្កា និងដាក់ទឹកដោះ'],
    severity: 'high',
    summary: 'សត្វល្អិតជញ្ជក់ទឹកដមនៅគល់ស្រូវ បង្កឱ្យស្រូវលឿងក្រៀមជាដុំៗ (ឆេះមមាច) និងជាភ្នាក់ងារចម្លងវីរុសស្រូវ។',
    symptoms: [
      'សត្វល្អិតតូចៗពណ៌ត្នោតតោងជាប់គល់ស្រូវក្បែរផ្ទៃទឹក ពេលវែកគុម្ពស្រូវឃើញលោតចេញ',
      'ដើមស្រូវប្រែពណ៌លឿង រួចក្រៀមងាប់ជាវង់មូលៗ ហើយរីកធំឡើងយ៉ាងលឿន',
      'ស្រូវដួលរាបដល់ដី និងមានស្នាមខ្មៅៗនៅគល់ដើម',
    ],
    causes: 'កើតច្រើននៅរដូវប្រាំង ជាពិសេសស្រែដែលដាក់ជីអ៊ុយរ៉េច្រើនជ្រុល មានទឹកជ្រៅជាប់រហូត និងបាញ់ថ្នាំគីមីសម្លាប់សត្វល្អិតផ្តេសផ្តាសនាំឱ្យងាប់សត្រូវធម្មជាតិ។',
    treatment: [
      'បង្ហូរទឹកចេញពីស្រែឱ្យស្ងួតផ្ទៃដី ៣–៤ ថ្ងៃ ដើម្បីកាត់បន្ថយសំណើមនៅគល់ស្រូវ',
      'វែកជួរស្រូវជាចន្លោះៗ ឱ្យមានពន្លឺថ្ងៃ និងខ្យល់ចេញចូល',
      'បើមានលើសពី ១០–១៥ ក្បាលក្នុងមួយគុម្ព ប្រើថ្នាំកម្ចាត់មមាចត្នោតជំនាញ (ឧ. Pymetrozine ឬ Dinotefuran) បាញ់សំដៅទៅគល់ស្រូវ',
    ],
    prevention: [
      'ដាំពូជស្រូវធន់នឹងមមាចត្នោត (ដូចជា ជលសា ឬ OM5451) និងព្រោះស្រូវក្នុងរដូវស្របគ្នា',
      'ជៀសវាងបាញ់ថ្នាំសម្លាប់សត្វល្អិតប្រភេទទូលំទូលាយក្នុងរយៈពេល ៤០ ថ្ងៃដំបូង ដើម្បីរក្សាពីងពាង និងអណ្តើកមាស',
    ],
  },
  {
    id: 'bacterial-leaf-blight',
    nameKh: 'ជំងឺរលាកស្លឹកបាក់តេរី (ខ្លោចចុងស្លឹក)',
    nameEn: 'Bacterial Leaf Blight (Xanthomonas oryzae)',
    category: 'disease',
    seasons: ['wet', 'dry'],
    commonStages: ['បែកគុម្ពខ្លាំង', 'ផើម និងបង្កើតកួរ', 'ចេញផ្កា'],
    severity: 'high',
    summary: 'ជំងឺបាក់តេរីដែលរាតត្បាតលឿនក្រោយភ្លៀងធ្លាក់ខ្លាំង និងខ្យល់បក់ ធ្វើឱ្យគែមស្លឹកលឿងខ្លោចរលកៗ។',
    symptoms: [
      'ចាប់ផ្ដើមពីចុងស្លឹក និងគែមស្លឹកមានស្នាមជាំទឹក រួចប្រែជាពណ៌លឿង និងសប្រផេះជាផ្លូវរលកៗ',
      'ពេលព្រឹកព្រលឹមអាចឃើញដំណក់ទឹករំអិលពណ៌លឿងស្រាលលើស្លឹកឈឺ',
      'បើឆ្លងដល់ស្លឹកទង់ជ័យ ធ្វើឱ្យគ្រាប់ស្រូវមិនពេញល្អ និងទិន្នផលធ្លាក់ចុះខ្លាំង',
    ],
    causes: 'បាក់តេរីចូលតាមមុខរបួសស្លឹកដោយសារខ្យល់បក់ខ្លាំង ទឹកជំនន់លិចស្រែ និងការប្រើជីអាសូតច្រើនពេក។',
    treatment: [
      'ឈប់ដាក់ជីអ៊ុយរ៉េភ្លាម ហើយបន្ថែមជីប៉ូតាស្យូម (0-0-60) ២៥–៣០ គ.ក/ហិកតា ដើម្បីពង្រឹងជាលិកាស្លឹក',
      'បង្ហូរទឹករាក់ៗ កុំឱ្យទឹកលិចស្លឹក ឬហូរឆ្លងពីស្រែឈឺទៅស្រែល្អ',
      'ជៀសវាងចុះដើរក្នុងស្រែពេលស្លឹកសើមទឹកសន្សើម ដើម្បីកុំឱ្យចម្លងបាក់តេរី',
    ],
    prevention: [
      'ប្រើគ្រាប់ពូជស្អាតគ្មានជំងឺ និងគ្រប់គ្រងប្រព័ន្ធបង្ហូរទឹកឱ្យល្អនៅរដូវវស្សា',
      'ដាក់ជីតាមកម្រិតតុល្យភាព N-P-K កុំដាក់តែអ៊ុយរ៉េតែមួយមុខ',
    ],
  },
  {
    id: 'stem-borer',
    nameKh: 'ដង្កូវស៊ីដើមស្រូវ',
    nameEn: 'Yellow Stem Borer (Scirpophaga incertulas)',
    category: 'pest',
    seasons: ['wet', 'dry'],
    commonStages: ['បែកគុម្ពដំបូង', 'បែកគុម្ពខ្លាំង', 'ផើម និងបង្កើតកួរ', 'ចេញផ្កា'],
    severity: 'high',
    summary: 'ដង្កូវចោះចូលស៊ីខាងក្នុងដើមស្រូវ ធ្វើឱ្យងាប់បណ្ដូលកណ្ដាលពេលស្រូវនៅក្មេង និងកួរសស្កកពេលស្រូវចេញកួរ។',
    symptoms: [
      'ដំណាក់កាលបែកគុម្ព៖ បណ្ដូលកណ្ដាលងាប់ស្ងួតពណ៌លឿង ទាញចេញបានយ៉ាងងាយ (Deadheart)',
      'ដំណាក់កាលចេញកួរ៖ កួរស្រូវប្រែជាពណ៌សឈរត្រង់ និងស្កកគ្មានគ្រាប់ (Whitehead)',
      'ឃើញរន្ធតូចៗនៅគល់ដើម ឬសំបុកពងមេអំបៅពណ៌ត្នោតស្រាលលើចុងស្លឹក',
    ],
    causes: 'មេអំបៅពណ៌លឿងហើរមកពងលើស្លឹកពេលយប់ ជាពិសេសពេលស្រូវកំពុងលូតលាស់ខៀវខ្ចី ឬជិតផើម។',
    treatment: [
      'ដើរប្រមូលសំបុកពងនៅចុងស្លឹក និងដកដើមងាប់បណ្ដូលយកទៅបំផ្លាញចោលបើនៅមានតិច',
      'បើមានដើមងាប់បណ្ដូលលើស ១០% ឬឃើញមេអំបៅច្រើនពេលផើម ប្រើថ្នាំជ្រាបចូលដើម (ឧ. Chlorantraniliprole ឬ Cartap) តាមបច្ចេកទេស',
      'រក្សាទឹកក្នុងស្រែ ៣–៥ សង់ទីម៉ែត្រក្រោយប្រើថ្នាំគ្រាប់ ឬបាញ់ថ្នាំ',
    ],
    prevention: [
      'ភ្ជួរលុបជញ្ជ្រាំងក្រោយប្រមូលផល ដើម្បីកម្ចាត់ដង្កូវដែលសម្ងំក្នុងគល់ស្រូវ',
      'ដាក់អន្ទាក់ភ្លើង ឬតាមដានមេអំបៅពេលស្រូវអាយុ ៣៥–៥៥ ថ្ងៃ',
    ],
  },
  {
    id: 'sheath-blight',
    nameKh: 'ជំងឺរលួយគល់ / ពកស្រទាប់ដើម',
    nameEn: 'Sheath Blight (Rhizoctonia solani)',
    category: 'disease',
    seasons: ['wet', 'dry'],
    commonStages: ['បែកគុម្ពខ្លាំង', 'ផើម និងបង្កើតកួរ', 'ចេញផ្កា និងដាក់ទឹកដោះ'],
    severity: 'medium',
    summary: 'ជំងឺផ្សិតកើតលើស្រទាប់គល់ស្រូវជិតផ្ទៃទឹក មានស្នាមពពាលដូចស្បែកពស់ ធ្វើឱ្យដើមទន់ងាយដួល។',
    symptoms: [
      'មានស្នាមរាងពងក្រពើពណ៌ប្រផេះបៃតង គែមត្នោតក្រមៅលើស្រទាប់ដើមក្បែរផ្ទៃទឹក',
      'ស្នាមឡើងបន្តទៅលើដល់ស្លឹកទង់ជ័យ និងឃើញគ្រាប់ផ្សិតមូលតូចៗពណ៌ត្នោតជាប់លើដើម',
      'ស្រូវដួលងាយ និងគ្រាប់មិនសូវតឹងណែន',
    ],
    causes: 'កើតខ្លាំងនៅស្រែដែលព្រោះញឹកពេក គុម្ពស្រូវណែនហប់ខ្យល់ អាកាសធាតុក្ដៅសើម និងលើសជីអាសូត។',
    treatment: [
      'បង្ហូរទឹកបញ្ចេញបណ្ដោះអាសន្នឱ្យដីស្ងួតបន្តិច ដើម្បីបន្ថយសំណើមគល់',
      'បាញ់ថ្នាំកម្ចាត់ផ្សិតជំនាញ (ឧ. Validamycin ឬ Hexaconazole) សំដៅទៅផ្នែកគល់ដើម',
      'ផ្អាកដាក់ជីអ៊ុយរ៉េបន្ថែម',
    ],
    prevention: [
      'កុំព្រោះពូជលើសពី ១០០–១២០ គ.ក/ហិកតា ដើម្បីឱ្យគុម្ពស្រូវស្រឡះល្អ',
      'ដកស្មៅឱ្យស្អាត និងដាក់ជីប៉ូតាស្យូមឱ្យបានគ្រប់គ្រាន់',
    ],
  },
  {
    id: 'golden-apple-snail',
    nameKh: 'ខ្យងមាសបំផ្លាញសំណាប',
    nameEn: 'Golden Apple Snail (Pomacea canaliculata)',
    category: 'pest',
    seasons: ['wet', 'dry'],
    commonStages: ['សាប/ព្រោះ និងដុះពន្លក', 'សំណាប និងបែកគុម្ពដំបូង'],
    severity: 'high',
    summary: 'ខ្យងមាសស៊ីកាត់ដើមសំណាបខ្ចីៗអស់យ៉ាងលឿនក្នុងរយៈពេល ១–២០ ថ្ងៃដំបូងក្រោយព្រោះ ឬស្ទូង។',
    symptoms: [
      'សំណាបត្រូវបានកាត់ដាច់គល់ និងអណ្ដែតលើផ្ទៃទឹក ធ្វើឱ្យស្រែមានកន្លែងទំនេរធំៗ',
      'ឃើញចង្កោមពងពណ៌ផ្កាឈូកស្រស់តោងជាប់ស្មៅ ភ្លឺស្រែ ឬដើមស្រូវ',
    ],
    causes: 'ខ្យងមាសហូរតាមប្រឡាយទឹកចូលស្រែ និងសកម្មខ្លាំងពេលស្រែមានទឹកជ្រៅ។',
    treatment: [
      'បង្ហូរទឹកចេញឱ្យនៅសើមៗ ឬរាក់ក្រោម ២ សង់ទីម៉ែត្រ ក្នុងរយៈពេល ២ សប្ដាហ៍ដំបូង ព្រោះខ្យងមាសពិបាកផ្លាស់ទីពេលគ្មានទឹក',
      'ជីកចង្អូរតូចៗជុំវិញស្រែ ដើម្បីឱ្យខ្យងប្រមូលផ្ដុំ រួចរើសដោយដៃ ឬប្រើស្លឹកល្ហុង/កន្ទក់ធ្វើនុយទាក់',
      'កម្ទេចចង្កោមពងពណ៌ផ្កាឈូកតាមភ្លឺស្រែឱ្យអស់',
    ],
    prevention: [
      'ដាក់សំណាញ់ត្រងនៅមាត់លូបញ្ចូលទឹក ដើម្បីការពារខ្យងមាសហូរចូលស្រែ',
      'បង្ហូរទឹកសម្ងួតស្រែឱ្យស្មើមុនព្រោះពូជ',
    ],
  },
  {
    id: 'leaf-folder',
    nameKh: 'ដង្កូវមូរស្លឹកស្រូវ',
    nameEn: 'Rice Leaf Folder (Cnaphalocrocis medinalis)',
    category: 'pest',
    seasons: ['dry', 'wet'],
    commonStages: ['បែកគុម្ពខ្លាំង', 'ផើម និងបង្កើតកួរ'],
    severity: 'medium',
    summary: 'ដង្កូវមូរស្លឹកស្រូវជាបំពង់ រួចកោសស៊ីជាតិបៃតងខាងក្នុង ធ្វើឱ្យស្លឹកសស្ងួត និងកាត់បន្ថយរស្មីសំយោគ។',
    symptoms: [
      'ស្លឹកស្រូវត្រូវបានមូរតាមបណ្ដោយ និងមានស្នាមសឆ្នូតៗថ្លាខាងក្នុង',
      'ពេលបកស្លឹកមូរមើលឃើញដង្កូវតូចពណ៌បៃតងខ្ចីលោតរមួល',
    ],
    causes: 'កើតច្រើនពេលមេឃស្រទុំ ស្រែមានម្លប់ ឬដាក់ជីអាសូតច្រើនពេកធ្វើឱ្យស្លឹកទន់។',
    treatment: [
      'ក្នុងដំណាក់កាលបែកគុម្ព ស្រូវអាចស្ដារឡើងវិញដោយខ្លួនឯងបើខូចស្លឹកក្រោម ២៥% មិនចាំបាច់បាញ់ថ្នាំទេ',
      'ប្រសិនបើបំផ្លាញស្លឹកទង់ជ័យលើស ១៥% នៅដំណាក់កាលផើម/ចេញកួរ សូមប្រើថ្នាំជីវសាស្ត្រ Bt ឬថ្នាំសមស្របតាមការណែនាំ',
    ],
    prevention: [
      'កុំដាក់ជីអ៊ុយរ៉េច្រើនហួសកម្រិត និងសម្អាតស្មៅជុំវិញភ្លឺស្រែ',
    ],
  },
  {
    id: 'npk-deficiency',
    nameKh: 'កង្វះជីអាសូត (N) និងប៉ូតាស្យូម (K)',
    nameEn: 'Nitrogen & Potassium Deficiency',
    category: 'nutrient',
    seasons: ['dry', 'wet'],
    commonStages: ['សំណាប និងបែកគុម្ពដំបូង', 'បែកគុម្ពខ្លាំង', 'ផើម និងបង្កើតកួរ'],
    severity: 'medium',
    summary: 'កង្វះសារធាតុចិញ្ចឹមធ្វើឱ្យស្រូវលូតលាស់យឺត ស្លឹកលឿង បែកគុម្ពតិច និងគ្រាប់មិនពេញល្អ។',
    symptoms: [
      'កង្វះអាសូត (N)៖ ស្លឹកចាស់ផ្នែកខាងក្រោមលឿងស្មើពីចុងស្លឹក ដើមតូចស្គម បែកគុម្ពតិច',
      'កង្វះប៉ូតាស្យូម (K)៖ ចុង និងគែមស្លឹកចាស់ឡើងពណ៌លឿងត្នោតខ្លោច ដើមទន់ងាយដួល និងងាយឆ្លងជំងឺផ្សិត',
      'កង្វះផូស្វ័រ (P)៖ ដើមតឿ ស្លឹកបៃតងចាស់ខុសធម្មតា ឬមានពណ៌ស្វាយក្រមៅនៅគល់ស្លឹក',
    ],
    causes: 'ដីស្រែខ្សោះជីជាតិ ដាក់ជីខុសដំណាក់កាល ឬទឹកជន់ហូរនាំជីចេញអស់មុនដើមស្រូវស្រូបយកបាន។',
    treatment: [
      'បើខ្វះអាសូតពេលបែកគុម្ព៖ បន្ថែមជីអ៊ុយរ៉េ (46-0-0) ៤០–៥០ គ.ក/ហិកតា ពេលមានទឹករាក់ ២–៣ ស.ម',
      'បើខ្វះប៉ូតាស្យូមពេលផើម៖ បន្ថែមជីកាលី (0-0-60) ៣០–៤០ គ.ក/ហិកតា ដើម្បីឱ្យដើមរឹង និងដាក់គ្រាប់ណែន',
      'ពិនិត្យបន្ទះធៀបពណ៌ស្លឹក (LCC) មុនដាក់ជីបន្ថែម ដើម្បីសន្សំប្រាក់ និងមិនប៉ះពាល់ដំណាំ',
    ],
    prevention: [
      'ប្រើជីធម្មជាតិ ឬកំប៉ុស្ត ២–៣ តោន/ហិកតា រួមជាមួយជីគីមីទ្រាប់បាតមុនព្រោះ ឬស្ទូង',
      'ដាក់ជីបំប៉នបែងចែកជា ៣ លើកតាមដំណាក់កាលលូតលាស់',
    ],
  },
];

export function formatKhmerDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const [y, m, d] = parts;
  const monthsKh = [
    'មករា',
    'កុម្ភៈ',
    'មីនា',
    'មេសា',
    'ឧសភា',
    'មិថុនា',
    'កក្កដា',
    'សីហា',
    'កញ្ញា',
    'តុលា',
    'វិច្ឆិកា',
    'ធ្នូ',
  ];
  const monthName = monthsKh[m - 1] ?? String(m);
  return `${d} ${monthName} ${y}`;
}

export function addDaysToDateStr(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + days);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function getTodayDateStr(): string {
  const now = new Date();
  const yy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function diffDaysFromToday(plantingDateStr: string): number {
  const [py, pm, pd] = plantingDateStr.split('-').map(Number);
  const plantDate = new Date(py, (pm || 1) - 1, pd || 1);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.floor((today.getTime() - plantDate.getTime()) / msPerDay);
}

export function formatKg(kgPerHa: number, areaHectares: number): string {
  const total = Math.round(kgPerHa * areaHectares * 10) / 10;
  return Number.isInteger(total) ? `${total}` : total.toFixed(1);
}

export function buildFieldSchedule(field: RiceField): FieldSchedule {
  const total = Math.max(75, Math.min(180, field.durationDays || 105));
  const isDry = field.season === 'dry';
  const isTransplant = field.plantingMethod === 'transplant';

  // Proportional day milestones tailored to Cambodian rice phenology
  // Flowering always occurs ~30 days before harvest; panicle initiation ~55-60 days before harvest
  const harvestStart = Math.max(total - 20, Math.round(total * 0.8));
  const floweringStart = Math.max(harvestStart - 18, Math.round(total * 0.62));
  const panicleStart = Math.max(floweringStart - 18, Math.round(total * 0.44));
  const maxTilleringStart = Math.max(22, Math.min(panicleStart - 14, Math.round(total * 0.24)));
  const earlyTilleringStart = isTransplant ? 7 : 10;

  const s1End = earlyTilleringStart - 1;
  const s2End = maxTilleringStart - 1;
  const s3End = panicleStart - 1;
  const s4End = floweringStart - 1;
  const s5End = harvestStart - 1;

  const stages: GrowthStagePlan[] = [
    {
      id: 'stage-1',
      order: 1,
      nameKh: isTransplant ? 'ដំណាក់កាលស្ទូង និងចាក់ឫស' : 'ដំណាក់កាលព្រោះ និងដុះពន្លក',
      shortNameKh: 'ដុះពន្លក',
      startDay: 0,
      endDay: s1End,
      startDateStr: addDaysToDateStr(field.plantingDate, 0),
      endDateStr: addDaysToDateStr(field.plantingDate, s1End),
      waterLevelKh: isTransplant
        ? 'ទឹករាក់ ២–៣ ស.ម ដើម្បីឱ្យសំណាបឆាប់ចាក់ឫសថ្មី'
        : 'រក្សាដីសើមជោគ (គ្មានទឹកដក់) រយៈពេល ៧ ថ្ងៃដំបូង ដើម្បីឱ្យគ្រាប់ដុះស្មើល្អ',
      cropNeeds: [
        'ត្រូវការដីរាបស្មើ សំណើមគ្រប់គ្រាន់ និងពន្លឺថ្ងៃពេញលេញ',
        'ការពារកុំឱ្យទឹកលិចសំណាបខ្ចី និងទប់ស្កាត់ខ្យងមាស',
        'ត្រៀមជីទ្រាប់បាតសម្រាប់ពង្រឹងប្រព័ន្ធឫសដំបូង',
      ],
      fertilizerTitle: 'ជីទ្រាប់បាត (មុនព្រោះ/ស្ទូង ឬថ្ងៃទី ០–៣)',
      fertilizers: isDry
        ? [
            {
              id: 'f1-dap',
              formula: '18-46-0 (DAP)',
              nameKh: 'ជីដេអាប៉េ (DAP)',
              kgPerHa: 50,
              purpose: 'ជួយឱ្យឫសដុះវែង រឹងមាំ និងចាប់ដីលឿន',
              applicationTip: 'បាចទ្រាប់បាតពេលធ្វើដីចុងក្រោយ ឬថ្ងៃទី ០–៣',
            },
            {
              id: 'f1-npk',
              formula: '15-15-15',
              nameKh: 'ជីគ្រប់មុខ NPK 15-15-15',
              kgPerHa: 50,
              purpose: 'ផ្ដល់សារធាតុចិញ្ចឹមដំបូងពេញលេញសម្រាប់សំណាប',
              applicationTip: 'បាចឱ្យស្មើពេញស្រែពេលដីសើម',
            },
          ]
        : [
            {
              id: 'f1-dap-wet',
              formula: '18-46-0 (DAP)',
              nameKh: 'ជីដេអាប៉េ (DAP)',
              kgPerHa: 45,
              purpose: 'ជំរុញឫសសំណាបស្រូវវស្សាឱ្យរឹងមាំ ធន់នឹងទឹកភ្លៀង',
              applicationTip: 'បាចទ្រាប់បាតរួមជាមួយជីកំប៉ុស្ត ឬលាមកសត្វពុកផុយ',
            },
            {
              id: 'f1-kcl-wet',
              formula: '0-0-60 (KCl)',
              nameKh: 'ជីប៉ូតាស្យូម (កាលី)',
              kgPerHa: 20,
              purpose: 'ជួយឱ្យដើមរឹងតាំងពីក្មេង និងធន់នឹងភាពរាំងស្ងួតខ្លី',
              applicationTip: 'លាយបាចទ្រាប់បាតជាមួយជី DAP',
            },
          ],
      tasks: [
        {
          id: `${field.id}-t1-basal`,
          stageId: 'stage-1',
          dayDue: 1,
          dueDateStr: addDaysToDateStr(field.plantingDate, 1),
          title: 'បាចជីទ្រាប់បាត និងត្រួតពិនិត្យកម្រិតទឹកដំបូង',
          category: 'fertilizer',
          description: isDry
            ? 'បាចជី DAP (50 គ.ក/ហិកតា) និង NPK 15-15-15 (50 គ.ក/ហិកតា) ព្រមទាំងរក្សាដីសើមល្មម។'
            : 'បាចជី DAP (45 គ.ក/ហិកតា) និងកាលី (20 គ.ក/ហិកតា) ព្រមទាំងពិនិត្យភ្លឺស្រែរក្សាទឹកភ្លៀង។',
          priority: 'high',
        },
        {
          id: `${field.id}-t1-snail`,
          stageId: 'stage-1',
          dayDue: 5,
          dueDateStr: addDaysToDateStr(field.plantingDate, 5),
          title: 'ពិនិត្យខ្យងមាស និងដង់ស៊ីតេដំណុះសំណាប',
          category: 'pest',
          description: 'ដើរពិនិត្យមាត់លូ និងកន្លែងទឹកដក់ ប្រមូលខ្យងមាស និងពងពណ៌ផ្កាឈូកចេញពីស្រែ។',
          priority: 'high',
        },
      ],
      diseaseIds: ['golden-apple-snail', 'npk-deficiency'],
      stageSummary: 'រយៈពេលសំខាន់សម្រាប់ការដុះពន្លកស្មើល្អ ចាក់ឫសរឹងមាំ និងការពារខ្យងមាស។',
    },
    {
      id: 'stage-2',
      order: 2,
      nameKh: 'ដំណាក់កាលសំណាប និងបែកគុម្ពដំបូង',
      shortNameKh: 'បែកគុម្ពដំបូង',
      startDay: earlyTilleringStart,
      endDay: s2End,
      startDateStr: addDaysToDateStr(field.plantingDate, earlyTilleringStart),
      endDateStr: addDaysToDateStr(field.plantingDate, s2End),
      waterLevelKh: 'បញ្ចូលទឹករាក់ ២–៣ ស.ម ដើម្បីទប់ស្កាត់ស្មៅ និងជួយឱ្យស្រូវចាប់ផ្ដើមបែកគុម្ព',
      cropNeeds: [
        'ត្រូវការអាសូត (N) និងផូស្វ័រ (P) គ្រប់គ្រាន់ ដើម្បីជំរុញការបែកគុម្ពច្រើនដើម',
        'ត្រូវការកម្ចាត់ស្មៅឱ្យស្អាតមុនបាចជីលើកទី១ ដើម្បីកុំឱ្យស្មៅដណ្ដើមជី',
        'ពិនិត្យចន្លោះដាំមិនដុះ ហើយដាំជួសឱ្យបានមុនថ្ងៃទី ១៥',
      ],
      fertilizerTitle: `ដាក់ជីបំប៉នលើកទី ១ (ថ្ងៃទី ${earlyTilleringStart + 2}–${Math.min(s2End, earlyTilleringStart + 6)})`,
      fertilizers: isDry
        ? [
            {
              id: 'f2-urea-dry',
              formula: '46-0-0 (Urea)',
              nameKh: 'ជីអ៊ុយរ៉េ (អាសូត)',
              kgPerHa: 55,
              purpose: 'ជំរុញការលូតលាស់ស្លឹកបៃតង និងបែកគុម្ពដំបូងខ្លាំង',
              applicationTip: 'បាចពេលទឹករាក់ ២–៣ ស.ម ក្រោយដកស្មៅរួច',
            },
            {
              id: 'f2-npk-dry',
              formula: '20-20-15',
              nameKh: 'ជីល្បាយ NPK 20-20-15',
              kgPerHa: 50,
              purpose: 'ជួយឱ្យដើមធំរឹង និងចាក់ឫសជ្រៅ',
              applicationTip: 'បាចលាយជាមួយអ៊ុយរ៉េនៅពេលព្រឹក ឬរសៀល',
            },
          ]
        : [
            {
              id: 'f2-urea-wet',
              formula: '46-0-0 (Urea)',
              nameKh: 'ជីអ៊ុយរ៉េ (អាសូត)',
              kgPerHa: 40,
              purpose: 'ជំរុញសំណាបស្រូវវស្សាឱ្យងើបខៀវ និងចាប់ផ្ដើមបែកគុម្ព',
              applicationTip: 'បាចពេលស្រែមានទឹករាក់ៗ ២–៣ ស.ម មិនមានទឹកហូរចេញ',
            },
            {
              id: 'f2-16-20-0',
              formula: '16-20-0',
              nameKh: 'ជីអាម៉ូផូស 16-20-0',
              kgPerHa: 50,
              purpose: 'បង្កើនចំនួនគុម្ព និងពង្រឹងឫសស្រូវវស្សា',
              applicationTip: 'បាចឱ្យស្មើក្រោយសម្អាតស្មៅរួច',
            },
          ],
      tasks: [
        {
          id: `${field.id}-t2-weed`,
          stageId: 'stage-2',
          dayDue: earlyTilleringStart + 1,
          dueDateStr: addDaysToDateStr(field.plantingDate, earlyTilleringStart + 1),
          title: 'សម្អាតស្មៅ និងដាំជួសកន្លែងស្រូវងាប់',
          category: 'care',
          description: 'ដកស្មៅ ឬគ្រប់គ្រងស្មៅមុនដាក់ជី ដើម្បីឱ្យដើមស្រូវស្រូបយកជីបានពេញលេញ។',
          priority: 'high',
        },
        {
          id: `${field.id}-t2-fert1`,
          stageId: 'stage-2',
          dayDue: earlyTilleringStart + 4,
          dueDateStr: addDaysToDateStr(field.plantingDate, earlyTilleringStart + 4),
          title: 'ដាក់ជីបំប៉នលើកទី ១ (ជំរុញការបែកគុម្ព)',
          category: 'fertilizer',
          description: isDry
            ? 'បាចអ៊ុយរ៉េ (55 គ.ក/ហិកតា) និង NPK 20-20-15 (50 គ.ក/ហិកតា) ពេលទឹករាក់ ២–៣ ស.ម។'
            : 'បាចអ៊ុយរ៉េ (40 គ.ក/ហិកតា) និង 16-20-0 (50 គ.ក/ហិកតា) ពេលទឹកនឹងរាក់ៗ។',
          priority: 'high',
        },
      ],
      diseaseIds: ['golden-apple-snail', 'stem-borer', 'npk-deficiency'],
      stageSummary: 'សំណាបចាប់ផ្ដើមចាក់ឫសជ្រៅ និងបង្កើតកូនគុម្ពដំបូង ត្រូវការស្មៅស្អាត និងជីលើកទី១។',
    },
    {
      id: 'stage-3',
      order: 3,
      nameKh: 'ដំណាក់កាលបែកគុម្ពខ្លាំង (បែកគុម្ពអតិបរមា)',
      shortNameKh: 'បែកគុម្ពខ្លាំង',
      startDay: maxTilleringStart,
      endDay: s3End,
      startDateStr: addDaysToDateStr(field.plantingDate, maxTilleringStart),
      endDateStr: addDaysToDateStr(field.plantingDate, s3End),
      waterLevelKh: isDry
        ? 'អនុវត្តវិធីសើមឆ្លាស់ស្ងួត (AWD)៖ រក្សាទឹក ៣–៥ ស.ម រួចបង្ហូរសម្ងួតស្រែ ៤–៥ ថ្ងៃនៅចុងដំណាក់កាល ដើម្បីឱ្យឫសរឹង និងកុំឱ្យកើតគុម្ពឥតប្រយោជន៍'
        : 'រក្សាទឹក ៣–៥ ស.ម បើភ្លៀងធ្លាក់ខ្លាំងត្រូវបង្ហូរទឹកលើសចេញកុំឱ្យជ្រៅពេក',
      cropNeeds: [
        'ត្រូវការអាសូតតុល្យភាព ដើម្បីបង្កើនចំនួនដើមមានកួរ (កុំដាក់អ៊ុយរ៉េជ្រុលនាំឱ្យកើតជំងឺផ្លែស្ងួត និងមមាចត្នោត)',
        'ការសម្ងួតស្រែរយៈពេលខ្លី (៥ ថ្ងៃ) ជួយឱ្យឫសចាក់ជ្រៅ និងបន្ថយហានិភ័យជំងឺរលួយគល់',
        'តាមដានដង្កូវមូរស្លឹក ដង្កូវស៊ីដើម និងមមាចត្នោតនៅគល់ស្រូវរៀងរាល់ ៣–៤ ថ្ងៃ',
      ],
      fertilizerTitle: `ដាក់ជីបំប៉នលើកទី ២ (ថ្ងៃទី ${maxTilleringStart + 3}–${maxTilleringStart + 7})`,
      fertilizers: isDry
        ? [
            {
              id: 'f3-urea-dry',
              formula: '46-0-0 (Urea)',
              nameKh: 'ជីអ៊ុយរ៉េ (អាសូត)',
              kgPerHa: 50,
              purpose: 'ពង្រឹងកូនគុម្ពឱ្យលូតស្មើដើមមេ និងត្រៀមបង្កើតកួរ',
              applicationTip: 'ផ្អៀងផ្ទាត់ពណ៌ស្លឹក៖ បើស្លឹកបៃតងចាស់ខ្លាំង សូមបន្ថយអ៊ុយរ៉េ ២០%',
            },
            {
              id: 'f3-kcl-dry',
              formula: '0-0-60 (KCl)',
              nameKh: 'ជីប៉ូតាស្យូម (កាលី)',
              kgPerHa: 25,
              purpose: 'ជួយឱ្យដើមស្រូវរឹងមាំ ធន់នឹងជំងឺផ្លែស្ងួត និងមមាចត្នោត',
              applicationTip: 'បាចលាយជាមួយជីអ៊ុយរ៉េលើកទី ២',
            },
          ]
        : [
            {
              id: 'f3-urea-wet',
              formula: '46-0-0 (Urea)',
              nameKh: 'ជីអ៊ុយរ៉េ (អាសូត)',
              kgPerHa: 35,
              purpose: 'ជំរុញដើមស្រូវវស្សាឱ្យរឹងមាំមុនចូលដំណាក់កាលផើម',
              applicationTip: 'កុំបាចពេលមេឃជិតភ្លៀងខ្លាំង ដើម្បីកុំឱ្យហូរជីបាត់',
            },
            {
              id: 'f3-npk-wet',
              formula: '15-15-15',
              nameKh: 'ជីគ្រប់មុខ NPK 15-15-15',
              kgPerHa: 40,
              purpose: 'ផ្ដល់តុល្យភាពសារធាតុចិញ្ចឹម កាត់បន្ថយការដួលដើម',
              applicationTip: 'បាចឱ្យស្មើពេញស្រែពេលទឹករាក់',
            },
          ],
      tasks: [
        {
          id: `${field.id}-t3-fert2`,
          stageId: 'stage-3',
          dayDue: maxTilleringStart + 4,
          dueDateStr: addDaysToDateStr(field.plantingDate, maxTilleringStart + 4),
          title: 'ដាក់ជីបំប៉នលើកទី ២ (ពង្រឹងគុម្ព និងដើម)',
          category: 'fertilizer',
          description: isDry
            ? 'បាចអ៊ុយរ៉េ (50 គ.ក/ហិកតា) និងកាលី 0-0-60 (25 គ.ក/ហិកតា) ដោយផ្ទៀងផ្ទាត់ពណ៌ស្លឹកកុំឱ្យលើសអាសូត។'
            : 'បាចអ៊ុយរ៉េ (35 គ.ក/ហិកតា) និង NPK 15-15-15 (40 គ.ក/ហិកតា)។',
          priority: 'high',
        },
        {
          id: `${field.id}-t3-scout`,
          stageId: 'stage-3',
          dayDue: Math.round((maxTilleringStart + s3End) / 2),
          dueDateStr: addDaysToDateStr(field.plantingDate, Math.round((maxTilleringStart + s3End) / 2)),
          title: 'ត្រួតពិនិត្យជំងឺផ្លែស្ងួត មមាចត្នោត និងដង្កូវស៊ីដើម',
          category: 'pest',
          description: 'វែកគុម្ពស្រូវពិនិត្យគល់រកមមាចត្នោត និងពិនិត្យស្លឹករកស្នាមអុចរាងភ្នែក ឬថតរូបឱ្យ AI ជួយពិនិត្យ។',
          priority: 'high',
        },
        {
          id: `${field.id}-t3-awd`,
          stageId: 'stage-3',
          dayDue: s3End - 3,
          dueDateStr: addDaysToDateStr(field.plantingDate, s3End - 3),
          title: 'សម្ងួតស្រែពាក់កណ្ដាលរដូវ ៤–៥ ថ្ងៃ',
          category: 'water',
          description: 'បង្ហូរទឹកចេញឱ្យដីប្រេះស្រាលៗ មុនចូលដំណាក់កាលផើម ដើម្បីបង្កើនអុកស៊ីសែនដល់ឫស និងកុំឱ្យស្រូវដួល។',
          priority: 'medium',
        },
      ],
      diseaseIds: ['rice-blast', 'brown-planthopper', 'sheath-blight', 'leaf-folder', 'stem-borer'],
      stageSummary: 'ដំណាក់កាលកំណត់ចំនួនកួរក្នុងមួយម៉ែត្រការ៉េ ត្រូវការជីតុល្យភាព និងតាមដានសត្វល្អិតដិតដល់។',
    },
    {
      id: 'stage-4',
      order: 4,
      nameKh: 'ដំណាក់កាលផើម និងបង្កើតកួរ',
      shortNameKh: 'ផើម-បង្កើតកួរ',
      startDay: panicleStart,
      endDay: s4End,
      startDateStr: addDaysToDateStr(field.plantingDate, panicleStart),
      endDateStr: addDaysToDateStr(field.plantingDate, s4End),
      waterLevelKh: 'ត្រូវការទឹកជាចាំបាច់! រក្សាកម្រិតទឹកឱ្យជាប់ ៥ ស.ម ហាមឱ្យស្រែដាច់ទឹកក្នុងដំណាក់កាលផើមដាច់ខាត',
      cropNeeds: [
        'ដំណាំត្រូវការទឹក និងប៉ូតាស្យូម (K) ខ្ពស់បំផុត ដើម្បីបង្កើតកួរវែង និងចំនួនគ្រាប់ច្រើន',
        'ការដាច់ទឹកពេលផើមអាចធ្វើឱ្យគ្រាប់ស្កករហូតដល់ ៣០–៥០%',
        'ការពារស្លឹកទង់ជ័យ (Flag Leaf) កុំឱ្យកើតជំងឺផ្លែស្ងួត ឬដង្កូវមូរស្លឹក ព្រោះស្លឹកទង់ជ័យចិញ្ចឹមគ្រាប់ស្រូវ',
      ],
      fertilizerTitle: `ដាក់ជីបំប៉នកួរ លើកទី ៣ (ថ្ងៃទី ${panicleStart + 2}–${panicleStart + 5})`,
      fertilizers: isDry
        ? [
            {
              id: 'f4-kcl-dry',
              formula: '0-0-60 (KCl)',
              nameKh: 'ជីប៉ូតាស្យូម (កាលី)',
              kgPerHa: 40,
              purpose: 'ជួយឱ្យកួរវែង គ្រាប់តឹងណែន ទម្ងន់ធ្ងន់ និងដើមរឹងមិនដួល',
              applicationTip: 'បាចពេលចាប់ផ្ដើមផើម (វែកគល់ឃើញពន្លកកួរតូចប្រវែង ១–២ ម.ម)',
            },
            {
              id: 'f4-urea-dry',
              formula: '46-0-0 (Urea)',
              nameKh: 'ជីអ៊ុយរ៉េ (បរិមាណតិច)',
              kgPerHa: 30,
              purpose: 'ជួយទ្រទ្រង់ស្លឹកទង់ជ័យឱ្យបៃតងល្អសម្រាប់ចិញ្ចឹមគ្រាប់',
              applicationTip: 'ហាមដាក់លើសកម្រិត បើស្រែមានសញ្ញាជំងឺផ្លែស្ងួត ត្រូវកាត់អ៊ុយរ៉េចោលដាក់តែកាលី',
            },
          ]
        : [
            {
              id: 'f4-kcl-wet',
              formula: '0-0-60 (KCl)',
              nameKh: 'ជីប៉ូតាស្យូម (កាលី)',
              kgPerHa: 35,
              purpose: 'ជួយឱ្យកួរស្រូវវស្សាវែង គ្រាប់ពេញស្អាត និងបង្កើនក្លិនក្រអូប',
              applicationTip: 'បាចពេលស្រូវចាប់ផ្ដើមផើម ដោយរក្សាទឹកក្នុងស្រែ ៣–៥ ស.ម',
            },
            {
              id: 'f4-urea-wet',
              formula: '46-0-0 (Urea)',
              nameKh: 'ជីអ៊ុយរ៉េ (បរិមាណតិច)',
              kgPerHa: 25,
              purpose: 'រក្សាភាពបៃតងស្លឹកទង់ជ័យ (ប្រយ័ត្នកុំដាក់ច្រើនសម្រាប់ផ្ការំដួល នាំឱ្យដួល)',
              applicationTip: 'បើស្លឹកខៀវចាស់ស្រាប់ ដាក់តែជីកាលី 0-0-60 គ្រប់គ្រាន់ហើយ',
            },
          ],
      tasks: [
        {
          id: `${field.id}-t4-water`,
          stageId: 'stage-4',
          dayDue: panicleStart,
          dueDateStr: addDaysToDateStr(field.plantingDate, panicleStart),
          title: 'បញ្ចូលទឹករក្សាកម្រិត ៥ ស.ម សម្រាប់ដំណាក់កាលផើម',
          category: 'water',
          description: 'ធានាថាដីស្រែមានទឹកគ្រប់គ្រាន់ជាប់ជានិច្ច មិនឱ្យដាច់ទឹកពេលកំពុងបង្កើតកួរ។',
          priority: 'high',
        },
        {
          id: `${field.id}-t4-fert3`,
          stageId: 'stage-4',
          dayDue: panicleStart + 3,
          dueDateStr: addDaysToDateStr(field.plantingDate, panicleStart + 3),
          title: 'ដាក់ជីបំប៉នកួរ លើកទី ៣ (ផ្ដោតលើប៉ូតាស្យូម)',
          category: 'fertilizer',
          description: isDry
            ? 'បាចកាលី 0-0-60 (40 គ.ក/ហិកតា) និងអ៊ុយរ៉េតិចតួច (30 គ.ក/ហិកតា) ដើម្បីឱ្យកួរវែង និងគ្រាប់ពេញ។'
            : 'បាចកាលី 0-0-60 (35 គ.ក/ហិកតា) និងអ៊ុយរ៉េ (25 គ.ក/ហិកតា បើស្លឹកមិនខៀវចាស់ពេក)។',
          priority: 'high',
        },
        {
          id: `${field.id}-t4-disease`,
          stageId: 'stage-4',
          dayDue: panicleStart + 10,
          dueDateStr: addDaysToDateStr(field.plantingDate, panicleStart + 10),
          title: 'ការពារស្លឹកទង់ជ័យពីជំងឺផ្លែស្ងួតកកួរ និងរលាកស្លឹក',
          category: 'pest',
          description: 'ពិនិត្យស្លឹកលើគេបង្អស់ និងគល់ដើម។ បើឃើញស្នាមអុចខុសប្រក្រតី សូមថតរូបពិនិត្យដោយ AI ភ្លាម។',
          priority: 'high',
        },
      ],
      diseaseIds: ['rice-blast', 'bacterial-leaf-blight', 'stem-borer', 'brown-planthopper'],
      stageSummary: 'ដំណាក់កាលសំខាន់បំផុតសម្រាប់ទិន្នផល ត្រូវការទឹកជាប់ ជីកាលីបំប៉នកួរ និងការពារស្លឹកទង់ជ័យ។',
    },
    {
      id: 'stage-5',
      order: 5,
      nameKh: 'ដំណាក់កាលចេញផ្កា និងដាក់ទឹកដោះ',
      shortNameKh: 'ចេញផ្កា-ដាក់ម្សៅ',
      startDay: floweringStart,
      endDay: s5End,
      startDateStr: addDaysToDateStr(field.plantingDate, floweringStart),
      endDateStr: addDaysToDateStr(field.plantingDate, s5End),
      waterLevelKh: 'រក្សាទឹក ៣–៥ ស.ម ជាប់លាប់ ដើម្បីឱ្យផ្កាបង្កកំណើតល្អ និងគ្រាប់ដាក់ទឹកដោះពេញលេញ',
      cropNeeds: [
        'ហាមបាញ់ថ្នាំគីមីនៅពេលព្រឹក (ម៉ោង ៨:០០ – ១២:០០) ព្រោះផ្កាស្រូវកំពុងរីកបង្កកំណើត អាចបណ្ដាលឱ្យស្កក',
        'ឈប់ដាក់ជីអាសូតគ្រប់ប្រភេទ ដើម្បីកុំឱ្យកួរទុំមិនស្មើគ្នា',
        'តាមដានស្រឹង្គជញ្ជក់គ្រាប់ទឹកដោះ និងជំងឺផ្លែស្ងួតកកួរ',
      ],
      fertilizerTitle: 'ឈប់ដាក់ជីតាមដី (ប្រើតែបំប៉នតាមស្លឹកប្រសិនបើចាំបាច់)',
      fertilizers: [
        {
          id: 'f5-none',
          formula: 'ឈប់ប្រើអ៊ុយរ៉េ',
          nameKh: 'មិនដាក់ជីគីមីតាមដី',
          kgPerHa: 0,
          purpose: 'អនុញ្ញាតឱ្យដើមបញ្ជូនសារធាតុចិញ្ចឹមពីស្លឹកចូលទៅក្នុងគ្រាប់ស្រូវឱ្យពេញណែន',
          applicationTip: 'ប្រសិនបើស្លឹកខ្វះកាលីខ្លាំង អាចបាញ់ជីទឹកប៉ូតាស្យូមស្រាលៗនៅពេលល្ងាចក្រោយផ្កាបិទ',
        },
      ],
      tasks: [
        {
          id: `${field.id}-t5-flower`,
          stageId: 'stage-5',
          dayDue: floweringStart + 3,
          dueDateStr: addDaysToDateStr(field.plantingDate, floweringStart + 3),
          title: 'ពិនិត្យការចេញផ្កា និងរក្សាកម្រិតទឹកស្មើ',
          category: 'water',
          description: 'រក្សាទឹក ៣–៥ ស.ម និងជៀសវាងការរំខាន ឬបាញ់ថ្នាំពេលព្រឹកខណៈផ្កាស្រូវកំពុងរីក។',
          priority: 'high',
        },
        {
          id: `${field.id}-t5-milk`,
          stageId: 'stage-5',
          dayDue: floweringStart + 11,
          dueDateStr: addDaysToDateStr(field.plantingDate, floweringStart + 11),
          title: 'តាមដានជំងឺកកួរ មមាចត្នោត និងសត្វស្រឹង្គពេលដាក់ទឹកដោះ',
          category: 'pest',
          description: 'ពិនិត្យកួរស្រូវក្រែងមានស្នាមត្នោតនៅកកួរ ឬសត្វស្រឹង្គជញ្ជក់គ្រាប់ខ្ចី នៅពេលព្រឹកព្រលឹម ឬល្ងាច។',
          priority: 'medium',
        },
      ],
      diseaseIds: ['rice-blast', 'brown-planthopper', 'sheath-blight'],
      stageSummary: 'ស្រូវចេញកួរ រីកផ្កា និងចាប់ផ្ដើមដាក់ម្សៅ ត្រូវការទឹកស្មើ និងភាពស្ងប់ស្ងាត់ពេលផ្ការីក។',
    },
    {
      id: 'stage-6',
      order: 6,
      nameKh: 'ដំណាក់កាលទុំ និងត្រៀមប្រមូលផល',
      shortNameKh: 'ទុំ-ប្រមូលផល',
      startDay: harvestStart,
      endDay: total,
      startDateStr: addDaysToDateStr(field.plantingDate, harvestStart),
      endDateStr: addDaysToDateStr(field.plantingDate, total),
      waterLevelKh: 'បង្ហូរទឹកចេញឱ្យស្ងួតស្រែ ១០–១៤ ថ្ងៃមុនពេលច្រូតកាត់ ដើម្បីឱ្យគ្រាប់ទុំស្មើ និងងាយច្រូត',
      cropNeeds: [
        'បញ្ឈប់ការបាញ់ថ្នាំកសិកម្មគ្រប់ប្រភេទយ៉ាងតិច ១៤–២១ ថ្ងៃមុនច្រូត ដើម្បីសុវត្ថិភាពអ្នកបរិភោគ',
        'បង្ហូរទឹកសម្ងួតដីឱ្យរឹង ងាយស្រួលម៉ាស៊ីនច្រូតចូល និងកុំឱ្យគ្រាប់ស្រូវសើមដុះពន្លក',
        'ត្រៀមច្រូតនៅពេលគ្រាប់ស្រូវលើកួរទុំពណ៌មាស ៨៥–៩០% (សំណើមគ្រាប់ប្រហែល ២០–២២%)',
      ],
      fertilizerTitle: 'ឈប់ដាក់ជីទាំងស្រុង',
      fertilizers: [],
      tasks: [
        {
          id: `${field.id}-t6-drain`,
          stageId: 'stage-6',
          dayDue: Math.max(harvestStart, total - 12),
          dueDateStr: addDaysToDateStr(field.plantingDate, Math.max(harvestStart, total - 12)),
          title: 'បង្ហូរទឹកចេញឱ្យស្ងួតស្រែ (មុនច្រូត ១០–១៤ ថ្ងៃ)',
          category: 'water',
          description: 'បើកភ្លឺស្រែបង្ហូរទឹកចេញឱ្យអស់ ដើម្បីឱ្យស្រូវទុំស្មើ គ្រាប់រឹងល្អ និងដីរឹងស្រួលច្រូត។',
          priority: 'high',
        },
        {
          id: `${field.id}-t6-harvest`,
          stageId: 'stage-6',
          dayDue: total,
          dueDateStr: addDaysToDateStr(field.plantingDate, total),
          title: 'ច្រូតកាត់ប្រមូលផល និងសម្ងួតគ្រាប់ស្រូវ',
          category: 'harvest',
          description: 'ប្រមូលផលពេលកួរទុំពណ៌មាស ៨៥–៩០% រួចហាល ឬសម្ងួតភ្លាមៗឱ្យសំណើមចុះក្រោម ១៤% ដើម្បីរក្សាគុណភាពអង្ករ។',
          priority: 'high',
        },
      ],
      diseaseIds: ['brown-planthopper'],
      stageSummary: 'កួរស្រូវប្រែជាពណ៌មាស ត្រូវបង្ហូរទឹកចេញ និងត្រៀមឧបករណ៍ប្រមូលផលឱ្យទាន់ពេល។',
    },
  ];

  const daysAfterPlanting = diffDaysFromToday(field.plantingDate);
  const clampedDays = Math.max(0, Math.min(total, daysAfterPlanting));
  const progressPercent = Math.round((clampedDays / total) * 100);
  const daysRemaining = Math.max(0, total - daysAfterPlanting);
  const harvestDateStr = addDaysToDateStr(field.plantingDate, total);

  let status: FieldSchedule['status'] = 'growing';
  if (daysAfterPlanting < 0) status = 'upcoming';
  else if (daysAfterPlanting >= total - 5 && daysAfterPlanting <= total + 10) status = 'harvest_ready';
  else if (daysAfterPlanting > total + 10) status = 'completed';

  const currentStage =
    stages.find((s) => clampedDays >= s.startDay && clampedDays <= s.endDay) ?? stages[stages.length - 1];

  const allTasks = stages.flatMap((s) => s.tasks);

  return {
    daysAfterPlanting,
    totalDays: total,
    daysRemaining,
    progressPercent,
    harvestDateStr,
    status,
    currentStage,
    stages,
    allTasks,
  };
}

export function computeFieldAlerts(fields: RiceField[]): FieldAlert[] {
  const alerts: FieldAlert[] = [];

  for (const field of fields) {
    const schedule = buildFieldSchedule(field);
    const done = new Set(field.completedTaskIds);

    for (const task of schedule.allTasks) {
      if (done.has(task.id)) continue;
      const delta = task.dayDue - schedule.daysAfterPlanting;

      if (delta < 0 && delta >= -14) {
        alerts.push({
          id: `alert-${task.id}`,
          fieldId: field.id,
          fieldName: field.name,
          season: field.season,
          taskId: task.id,
          urgency: 'overdue',
          category: task.category,
          title: task.title,
          detail: task.description,
          dueLabel: `ហួសកំណត់ ${Math.abs(delta)} ថ្ងៃ (${formatKhmerDate(task.dueDateStr)})`,
          dayDelta: delta,
        });
      } else if (delta >= 0 && delta <= 4) {
        alerts.push({
          id: `alert-${task.id}`,
          fieldId: field.id,
          fieldName: field.name,
          season: field.season,
          taskId: task.id,
          urgency: 'urgent',
          category: task.category,
          title: task.title,
          detail: task.description,
          dueLabel: delta === 0 ? 'ត្រូវធ្វើថ្ងៃនេះ' : `នៅសល់ ${delta} ថ្ងៃ (${formatKhmerDate(task.dueDateStr)})`,
          dayDelta: delta,
        });
      } else if (delta > 4 && delta <= 12) {
        alerts.push({
          id: `alert-${task.id}`,
          fieldId: field.id,
          fieldName: field.name,
          season: field.season,
          taskId: task.id,
          urgency: 'upcoming',
          category: task.category,
          title: task.title,
          detail: task.description,
          dueLabel: `នៅសល់ ${delta} ថ្ងៃ (${formatKhmerDate(task.dueDateStr)})`,
          dayDelta: delta,
        });
      }
    }

    // Add an active stage disease watch alert if field is currently growing
    if (schedule.status === 'growing' && schedule.currentStage.diseaseIds.length > 0) {
      const stageDiseases = RICE_DISEASES.filter((d) =>
        schedule.currentStage.diseaseIds.includes(d.id) && d.severity === 'high',
      );
      if (stageDiseases.length > 0) {
        const names = stageDiseases.slice(0, 2).map((d) => d.nameKh).join(' និង ');
        alerts.push({
          id: `watch-${field.id}-${schedule.currentStage.id}`,
          fieldId: field.id,
          fieldName: field.name,
          season: field.season,
          urgency: 'watch',
          category: 'pest',
          title: `ប្រុងប្រយ័ត្ន៖ ${names}`,
          detail: `នៅដំណាក់កាល "${schedule.currentStage.shortNameKh}" (ថ្ងៃទី ${schedule.daysAfterPlanting}) សូមដើរពិនិត្យស្លឹក និងគល់ស្រូវជាប្រចាំ ឬថតរូបឱ្យ AI ពិនិត្យ។`,
          dueLabel: `ដំណាក់កាល៖ ${schedule.currentStage.shortNameKh}`,
          dayDelta: 99,
        });
      }
    }
  }

  const orderWeight = { overdue: 0, urgent: 1, upcoming: 2, watch: 3 };
  return alerts.sort((a, b) => {
    if (orderWeight[a.urgency] !== orderWeight[b.urgency]) {
      return orderWeight[a.urgency] - orderWeight[b.urgency];
    }
    return a.dayDelta - b.dayDelta;
  });
}

export function createInitialSampleFields(): RiceField[] {
  const today = getTodayDateStr();
  return [
    {
      id: 'field-sample-dry',
      name: 'ស្រែបឹងវែង (ខាងជើង)',
      season: 'dry',
      varietyId: 'sen-kra-ob',
      varietyName: 'សែនក្រអូប',
      durationDays: 105,
      plantingDate: addDaysToDateStr(today, -27),
      plantingMethod: 'broadcast',
      soilType: 'alluvial',
      areaHectares: 1.5,
      locationNote: 'ឃុំព្រែកអំបិល · មានប្រឡាយទឹកស្រោចស្រព',
      completedTaskIds: [
        'field-sample-dry-t1-basal',
        'field-sample-dry-t1-snail',
        'field-sample-dry-t2-weed',
        'field-sample-dry-t2-fert1',
      ],
      createdAt: addDaysToDateStr(today, -27),
    },
    {
      id: 'field-sample-wet',
      name: 'ស្រែទំនាបខាងត្បូង',
      season: 'wet',
      varietyId: 'phka-rumduol',
      varietyName: 'ផ្ការំដួល',
      durationDays: 135,
      plantingDate: addDaysToDateStr(today, -61),
      plantingMethod: 'transplant',
      soilType: 'sandy-loam',
      areaHectares: 2.0,
      locationNote: 'ស្រុកកំពង់ត្របែក · ដីល្បាយខ្សាច់',
      completedTaskIds: [
        'field-sample-wet-t1-basal',
        'field-sample-wet-t1-snail',
        'field-sample-wet-t2-weed',
        'field-sample-wet-t2-fert1',
        'field-sample-wet-t3-fert2',
        'field-sample-wet-t3-scout',
        'field-sample-wet-t3-awd',
      ],
      createdAt: addDaysToDateStr(today, -61),
    },
  ];
}
