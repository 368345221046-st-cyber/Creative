import React, { useState, useEffect } from 'react';
import { 
  Text, 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView, 
  StatusBar, 
  TextInput, 
  Switch,
  Dimensions,
  Linking
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// =========================================================================
// 📱 MAIN APPLICATION ENTRY POINT WITH DYNAMIC STATE
// =========================================================================
export default function App() {
  const [currentScreen, setCurrentScreen] = useState(1);

  // States สำหรับระเบียบการเรียนรู้และการคำนวณโต้ตอบในทุกๆ บทเรียน
  const [selectedCreatorStyle, setSelectedCreatorStyle] = useState(null); // Screen 1
  const [watermarkOff, setWatermarkOff] = useState(false);               // Screen 3
  const [waterVolume, setWaterVolume] = useState('4');                   // Screen 5
  const [selectedHookFormula, setSelectedHookFormula] = useState(1);     // Screen 6
  const [storyboard, setStoryboard] = useState({                         // Screen 7
    hook: 'ทายซิป้าคนนี้เต้นสะบัดในซูมแกอายุเท่าไหร่?',
    body: 'พาเดินดูรอบเซ็นเตอร์แอมเวย์ พลังบวก และแนะขวดนิวทริไลท์',
    cta: 'ใครอยากมาสนุกและสุขภาพดีด้วยกัน ทักมาคุยกันได้เลยนะ!'
  });
  const [bannedWordChecked, setBannedWordChecked] = useState(null);      // Screen 8
  const [bgMusicVolume, setBgMusicVolume] = useState(15);                // Screen 8
  const [creatorName, setCreatorName] = useState('');                    // Screen 9
  const [selectedNamingFormula, setSelectedNamingFormula] = useState(1); // Screen 9
  const [recordingSeconds, setRecordingSeconds] = useState(0);           // Screen 10
  const [isRecording, setIsRecording] = useState(false);                 // Screen 10
  const [checklist, setChecklist] = useState({                           // Screen 10
    hook: false,
    audio: false,
    caption: false,
    export: false,
    hashtag: false,
  });

  // ระบบจำลองตัวนับวินาทีอัดวิดีโอส่งการบ้าน (60-80 วินาที)
  useEffect(() => {
    let interval = null;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // ฟังก์ชันลิงก์ดาวน์โหลดอย่างเป็นทางการ
  const handleOpenStore = (store) => {
    if (store === 'ios') {
      Linking.openURL('https://apps.apple.com/th/app/capcut-video-editor/id1500855883');
    } else {
      Linking.openURL('https://play.google.com/store/apps/details?id=com.lemon.lvoverseas');
    }
  };

  // ฟังก์ชันสลับการเรนเดอร์หน้าจอตามหัวข้อ (1 ถึง 10)
  const renderScreen = () => {
    switch (currentScreen) {
      case 1: 
        return <ScreenWelcome selectedStyle={selectedCreatorStyle} setSelectedStyle={setSelectedCreatorStyle} onNext={() => setCurrentScreen(2)} />;
      case 2: 
        return <ScreenInstall onOpenStore={handleOpenStore} onNext={() => setCurrentScreen(3)} onBack={() => setCurrentScreen(1)} />;
      case 3: 
        return <ScreenSettings watermarkOff={watermarkOff} setWatermarkOff={setWatermarkOff} onNext={() => setCurrentScreen(4)} onBack={() => setCurrentScreen(2)} />;
      case 4: 
        return <ScreenPrep onNext={() => setCurrentScreen(5)} onBack={() => setCurrentScreen(3)} />;
      case 5: 
        return <ScreenCalc waterVolume={waterVolume} setWaterVolume={setWaterVolume} onNext={() => setCurrentScreen(6)} onBack={() => setCurrentScreen(4)} />;
      case 6: 
        return <ScreenHookFormula selected={selectedHookFormula} setSelected={setSelectedHookFormula} onNext={() => setCurrentScreen(7)} onBack={() => setCurrentScreen(5)} />;
      case 7: 
        return <ScreenStoryboard storyboard={storyboard} setStoryboard={setStoryboard} onNext={() => setCurrentScreen(8)} onBack={() => setCurrentScreen(6)} />;
      case 8: 
        return <ScreenBannedWords checked={bannedWordChecked} setChecked={setBannedWordChecked} volume={bgMusicVolume} setVolume={setBgMusicVolume} onNext={() => setCurrentScreen(9)} onBack={() => setCurrentScreen(7)} />;
      case 9: 
        return <ScreenNaming name={creatorName} setName={setCreatorName} formula={selectedNamingFormula} setFormula={setSelectedNamingFormula} onNext={() => setCurrentScreen(10)} onBack={() => setCurrentScreen(8)} />;
      case 10: 
        return <ScreenChecklist checklist={checklist} setChecklist={setChecklist} recordingSeconds={recordingSeconds} isRecording={isRecording} setIsRecording={setIsRecording} setRecordingSeconds={setRecordingSeconds} onStartOver={() => { setCurrentScreen(1); setIsRecording(false); setRecordingSeconds(0); }} onBack={() => setCurrentScreen(9)} />;
      default: 
        return <ScreenWelcome selectedStyle={selectedCreatorStyle} setSelectedStyle={setSelectedCreatorStyle} onNext={() => setCurrentScreen(2)} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />

      {/* 🧭 TOP TRANSITIONAL HUD NAVIGATION */}
      <View style={styles.hudNavbar}>
        <Text style={styles.hudBrand}>CREATIVE DIGITAL MEDIA 2026</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hudNavbarScroll}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <TouchableOpacity 
              key={num} 
              style={[
                styles.hudIndicatorDot, 
                currentScreen === num && styles.hudIndicatorActive,
                currentScreen > num && styles.hudIndicatorPassed
              ]}
              onPress={() => setCurrentScreen(num)}
            >
              <Text style={[styles.hudIndicatorText, currentScreen === num && styles.hudIndicatorTextActive]}>
                {num}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* 🖥️ ACTIVE SCREEN PORTAL */}
      <View style={styles.screenWrapper}>
        {renderScreen()}
      </View>
    </SafeAreaView>
  );
}

// ==========================================
// 📱 SCREEN 1: Welcome & Creator Identity (สายไหน?)
// ==========================================
function ScreenWelcome({ selectedStyle, setSelectedStyle, onNext }) {
  const stylesList = [
    { id: 1, title: '🤣 แนวบันเทิง (Entertainment)', desc: 'มุกตลก, Skits, Vlog ชิลๆ, ดึงคนด้วยความสนุกสนาน' },
    { id: 2, title: '🌟 แนวบันดาลใจ (Motivational)', desc: 'พัฒนาตนเอง, คติคำคมพาวเวอร์, คีบพลังงานบวกเซ็นเตอร์' },
    { id: 3, title: '🛍️ แนวโน้มน้าวใจ (Persuasive)', desc: 'รีวิวเปรียบเทียบก่อน-หลังล้าง, แนะนำพิกัดสินค้าแอมเวย์' },
    { id: 4, title: '💬 แนวมีส่วนร่วม (Interactive)', desc: 'ตั้งโพล, Q&A ปัญหาคาใจสุขภาพ, เผยเบื้องหลังทุ่มเททำงาน' },
    { id: 5, title: '📖 แนวเล่าเรื่อง (Storytelling)', desc: 'Mini Documentary, อธิบายประวัติและเรื่องยากๆ ให้เหมือนนิทาน' }
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <View style={styles.heroGlowSection}>
        <View style={styles.playfulBadge}>
          <Text style={styles.playfulBadgeText}>🚀 DIGITAL CREATOR ACADEMY 2026</Text>
        </View>
        <Text style={styles.heroTitle}>สร้างวิดีโอมือโปร{"\n"}<Text style={styles.skyAccentText}>ขยายธุรกิจล้านวิว</Text></Text>
        <Text style={styles.heroSub}>
          เจาะลึกกลยุทธ์การทำคลิปสั้น ตั้งแต่ค้นหาตัวตน สูตรเขียนคำพาดหัว การวาดสตอรี่บอร์ด ตลอดจนเทคนิคผสมสูตรทองคำและตัดต่อใน <Text style={{color: '#0284C7', fontWeight: 'bold'}}>CapCut</Text>
        </Text>
      </View>

      <View style={styles.whiteCard}>
        <Text style={styles.cardHeadline}>🎯 คำถามแรก: คุณเป็นครีเอเตอร์สายไหน?</Text>
        <Text style={styles.cardSubText}>คลิกเลือกสไตล์ที่เหมาะกับบุคลิกช่องของคุณเพื่อรับแนวทางเฉพาะทาง:</Text>
        
        {stylesList.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={[
              styles.styleSelectorButton, 
              selectedStyle === item.id && styles.styleSelectorButtonActive
            ]}
            onPress={() => setSelectedStyle(item.id)}
          >
            <Text style={[styles.styleBtnTitle, selectedStyle === item.id && styles.activeStyleText]}>
              {item.title}
            </Text>
            <Text style={[styles.styleBtnDesc, selectedStyle === item.id && styles.activeStyleTextDesc]}>
              {item.desc}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity 
        style={[styles.btnPlayfulCoral, !selectedStyle && styles.btnDisabled]} 
        onPress={onNext}
        disabled={!selectedStyle}
      >
        <Text style={styles.btnPlayfulCoralText}>
          {selectedStyle ? 'ยืนยันตัวตนแล้วลุยต่อ ✨' : 'โปรดเลือกสไตล์ของคุณด้านบน'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ==========================================
// 📱 SCREEN 2: Install & Device Specs
// ==========================================
function ScreenInstall({ onOpenStore, onNext, onBack }) {
  return (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <Text style={styles.screenPageHeader}>STEP 02 / 10</Text>
      <Text style={styles.screenPageTitle}>ดาวน์โหลดแอป & เช็คสเปกเครื่อง</Text>
      <Text style={styles.screenPageSub}>ก่อนจะเริ่มต้นประกอบโครงร่างวิดีโอ ให้ตรวจสอบความพร้อมเพื่อความลื่นไหลในการเรนเดอร์</Text>

      <View style={styles.whiteCard}>
        <Text style={styles.cardHeadline}>📥 ดาวน์โหลดแอป CapCut จากสโตร์จริง:</Text>
        
        <View style={styles.downloadButtonsContainer}>
          <TouchableOpacity style={styles.btnDownloadStore} onPress={() => onOpenStore('ios')}>
            <Ionicons name="logo-apple" size={20} color="#1F2937" />
            <Text style={styles.btnDownloadStoreText}>App Store (iOS)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btnDownloadStore, { borderColor: '#10B981' }]} onPress={() => onOpenStore('android')}>
            <Ionicons name="logo-android" size={20} color="#10B981" />
            <Text style={[styles.btnDownloadStoreText, { color: '#10B981' }]}>Play Store (Android)</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.rowTwoColumn}>
        <View style={styles.specWhiteCard}>
          <Ionicons name="hardware-chip-outline" size={24} color="#0284C7" />
          <Text style={styles.specTitle}>สเปก iOS แนะนำ</Text>
          <Text style={styles.specDesc}>iOS 11.0 ขึ้นไป</Text>
          <Text style={styles.specHint}>พื้นที่ว่างอย่างน้อย 5-10 GB</Text>
        </View>

        <View style={styles.specWhiteCard}>
          <Ionicons name="speedometer-outline" size={24} color="#F43F5E" />
          <Text style={styles.specTitle}>สเปก Android</Text>
          <Text style={styles.specDesc}>Android 5.0 ขึ้นไป</Text>
          <Text style={styles.specHint}>RAM เริ่มต้น 4 GB ขึ้นไป</Text>
        </View>
      </View>

      <View style={styles.bottomButtonsRow}>
        <TouchableOpacity style={styles.btnActionSecondary} onPress={onBack}>
          <Text style={styles.btnActionSecondaryText}>ย้อนกลับ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnActionPrimaryHalf} onPress={onNext}>
          <Text style={styles.btnActionText}>ยืนยันการติดตั้ง</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ==========================================
// 📱 SCREEN 3: Settings & Ending Watermark Removal
// ==========================================
function ScreenSettings({ watermarkOff, setWatermarkOff, onNext, onBack }) {
  return (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <Text style={styles.screenPageHeader}>STEP 03 / 10</Text>
      <Text style={styles.screenPageTitle}>ปิดลายน้ำตอนท้าย CapCut อัตโนมัติ</Text>
      <Text style={styles.screenPageSub}>วิธีการลบลายน้ำโลโก้โฆษณาตอนจบของโครงการออกแบบวิดีโอ เพื่อให้งานของเราดูพรีเมียม สะอาดตา และหรูหรา</Text>

      <View style={styles.whiteCard}>
        <Text style={styles.cardHeadline}>📝 ทางเข้าล็อคอินที่ปลอดภัย:</Text>
        <Text style={styles.bulletListItem}>• <Text style={{color: '#0284C7', fontWeight: 'bold'}}>เชื่อม TikTok:</Text> ดึงกระแสเพลงฮิตและเทรนด์ทอล์กเข้ามาพารันวงการได้ดีที่สุด</Text>
        <Text style={styles.bulletListItem}>• <Text style={{color: '#1F2937', fontWeight: 'bold'}}>Google / Apple ID:</Text> มั่นใจระบบเก็บข้อมูลโปรเจกต์งาน คลาวด์ฟรีไม่ลอยหาย</Text>
      </View>

      <View style={[styles.interactiveBox, { borderColor: '#F43F5E' }]}>
        <Text style={styles.interactiveBoxTitle}>⚙️ แดชบอร์ดจำลองหน้าแผงควบคุมสวิตช์:</Text>
        <View style={styles.switchControlRow}>
          <View style={{flex: 1}}>
            <Text style={styles.switchControlTitle}>เพิ่มบทลงท้ายเริ่มต้น</Text>
            <Text style={styles.switchControlSub}>(Add Default Ending - มีโลโก้โฆษณาแทรก)</Text>
          </View>
          <Switch
            value={!watermarkOff}
            onValueChange={() => setWatermarkOff(!watermarkOff)}
            trackColor={{ false: '#E5E7EB', true: '#F43F5E' }}
            thumbColor={watermarkOff ? '#0284C7' : '#9CA3AF'}
          />
        </View>

        <View style={styles.statusBoxContainer}>
          <Text style={[styles.statusBoxText, watermarkOff ? {color: '#059669'} : {color: '#DC2626'}]}>
            {watermarkOff 
              ? '✅ เลิศเลอ! สับสวิตช์ปิดเรียบร้อย คลิปงานส่งออกจะไม่มีลายน้ำมารบกวน' 
              : '⚠️ ระวัง! ลายน้ำโลโก้จะแนบไปที่ 2-3 วินาทีสุดท้ายโดยอัตโนมัติหากไม่ปิด'
            }
          </Text>
        </View>
      </View>

      <View style={styles.bottomButtonsRow}>
        <TouchableOpacity style={styles.btnActionSecondary} onPress={onBack}>
          <Text style={styles.btnActionSecondaryText}>ย้อนกลับ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnActionPrimaryHalf} onPress={onNext}>
          <Text style={styles.btnActionText}>ตั้งค่าเรียบร้อยแล้ว</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ==========================================
// 📱 SCREEN 4: Amway Car Wash Prep & Amway Steps
// ==========================================
function ScreenPrep({ onNext, onBack }) {
  return (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <Text style={styles.screenPageHeader}>STEP 04 / 10</Text>
      <Text style={styles.screenPageTitle}>คู่มือการเตรียมสินค้า & สเต็ปคาร์วอช</Text>
      <Text style={styles.screenPageSub}>การจัดฉากอุปกรณ์ให้เหมาะสมเป็นรากฐานของการยึดสายตาผู้ชมให้คล้อยตามวิดีโอรีวิว</Text>

      <View style={styles.whiteCard}>
        <Text style={styles.cardHeadline}>🧴 เช็คลิสต์อุปกรณ์การทำงานจริง:</Text>
        
        <View style={styles.featureItemRow}>
          <Text style={styles.featureItemNumber}>1</Text>
          <View style={{flex: 1}}>
            <Text style={styles.featureItemTitle}>Amway Car Wash (ผลิตภัณฑ์ความเงางาม)</Text>
            <Text style={styles.featureItemDesc}>สูตรขจัดเขม่าดิน คราบน้ำมัน ยางไม้ อ่อนโยนแต่มีประสิทธิภาพ หันฉลากสินค้าเข้าหาผู้พิจารณาเสมอ</Text>
          </View>
        </View>

        <View style={styles.featureItemRow}>
          <Text style={styles.featureItemNumber}>2</Text>
          <View style={{flex: 1}}>
            <Text style={styles.featureItemTitle}>ระบบถังล้างคู่ (Two-Bucket Method)</Text>
            <Text style={styles.featureItemDesc}>ถังผสมแชมพู 1 ถัง และถังเปล่าบรรจุน้ำสะอาดเพื่อล้างตะกอนฝุ่นจากถุงมือถูรถ ป้องกันริ้วรอยขนแมว</Text>
          </View>
        </View>

        <View style={styles.featureItemRow}>
          <Text style={styles.featureItemNumber}>3</Text>
          <View style={{flex: 1}}>
            <Text style={styles.featureItemTitle}>ถุงมือไมโครไฟเบอร์ (Wash Mitt)</Text>
            <Text style={styles.featureItemDesc}>ดึงเอาประสิทธิภาพฟองหนานุ่มของผลิตภัณฑ์ล้างรถมาละเลงลงผิวหน้าสีได้อย่างสมูธ</Text>
          </View>
        </View>
      </View>

      <View style={styles.bottomButtonsRow}>
        <TouchableOpacity style={styles.btnActionSecondary} onPress={onBack}>
          <Text style={styles.btnActionSecondaryText}>ย้อนกลับ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnActionPrimaryHalf} onPress={onNext}>
          <Text style={styles.btnActionText}>ยืนยันความเข้าใจ</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ==========================================
// 📱 SCREEN 5: Amway Gold-Ratio Calculator (1:800)
// ==========================================
function ScreenCalc({ waterVolume, setWaterVolume, onNext, onBack }) {
  const parsedWater = parseFloat(waterVolume) || 0;
  // สูตรความเข้มข้นทองคำประหยัดสุดคุ้ม: 5 มล. ต่อน้ำ 4 ลิตร (สัดส่วน 1:800)
  const amwayDose = ((parsedWater * 5) / 4).toFixed(1);
  const capsEstimate = (parseFloat(amwayDose) / 5).toFixed(1); // 1 ฝาขวดเฉลี่ยประมาณ 5 มล.

  return (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <Text style={styles.screenPageHeader}>STEP 05 / 10</Text>
      <Text style={styles.screenPageTitle}>สูตรผสมน้ำยาอัตราทองคำ (1:800)</Text>
      <Text style={styles.screenPageSub}>ระบุขนาดลิตรของน้ำในถังของคุณ เพื่อคำนวณปริมาณน้ำยาของแอมเวย์ที่จะสลายคราบดินและเคลือบแก้วได้คุ้มค่าที่สุด</Text>

      <View style={[styles.interactiveBox, { borderColor: '#0284C7' }]}>
        <Text style={styles.inputLabel}>💧 ระบุปริมาณน้ำสะอาดในถังผสม (หน่วย: ลิตร)</Text>
        <TextInput
          style={styles.numericTextInput}
          keyboardType="numeric"
          value={waterVolume}
          onChangeText={setWaterVolume}
          placeholder="ระบุปริมาณน้ำ (เช่น 4, 8, 12...)"
          placeholderTextColor="#9CA3AF"
        />

        <View style={styles.calculatorVisualResult}>
          <Text style={styles.calcResultLabel}>ปริมาณน้ำยา Amway ที่ลงตัว:</Text>
          <Text style={styles.calcResultVolume}>{amwayDose} มิลลิลิตร (ml)</Text>
          <Text style={styles.calcResultCap}>เทียบเท่าประมาณ <Text style={{color: '#F43F5E', fontWeight: 'bold'}}>{capsEstimate} ฝาตวง</Text></Text>
          
          <View style={styles.simulatedBucketGraphic}>
            <View style={[styles.simulatedWaterFill, { height: `${Math.min(parsedWater * 8, 100)}%` }]} />
            <Text style={styles.simulatedBucketText}>ระดับน้ำในถังผสมคาร์วอช {parsedWater} ลิตร</Text>
          </View>
        </View>
      </View>

      <View style={styles.bottomButtonsRow}>
        <TouchableOpacity style={styles.btnActionSecondary} onPress={onBack}>
          <Text style={styles.btnActionSecondaryText}>ย้อนกลับ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnActionPrimaryHalf} onPress={onNext}>
          <Text style={styles.btnActionText}>คำนวณสำเร็จ</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ==========================================
// 📱 SCREEN 6: Hook Clip Formula Studio
// ==========================================
function ScreenHookFormula({ selected, setSelected, onNext, onBack }) {
  const formulas = [
    {
      id: 1,
      title: '🏆 สูตรที่ 1: "ทายผลลัพธ์" (เปิดด้วยความน่าทึ่ง)',
      concept: 'หยิบยิ้ม ดึงผู้ใหญ่อายุยืน แอมเวย์เซ็นเตอร์ที่ดูแลตัวเองอย่างดีมาเรียกยอดไลก์',
      words: 'เห็นหน้าแบบนี้... ทายซิอายุเท่าไหร่?!',
      example: 'เห็นป้าคนนี้เต้นสะบัดในซูมทายซิแกอายุเท่าไหร่? ...เฉลย 70 กว่าแล้วนะแม่!'
    },
    {
      id: 2,
      title: '🩺 สูตรที่ 2: "จี้จุดเจ็บ" (เอาปัญหามาเปิดก่อน)',
      concept: 'คัดกรองกลุ่มเป้าหมายผู้มีปัญหาสุขภาพกระดูก ข้อต่อ ปากเหม็น ตื่นเต้นฟังต่อ',
      words: 'ใครลุกก็โอย นั่งก็โอย ฟังทางนี้ด่วน!',
      example: 'เบื่อไหม? ตื่นเช้ามาแล้วรู้สึกปากเหม็นบูด มีกลิ่นปากรบกวนความมั่นใจ...'
    },
    {
      id: 3,
      title: '🤪 สูตรที่ 3: "ขัดแย้งสายตา" (กวนสไตล์เจน Z)',
      concept: 'ภาพกับการเตือนสวนทางหักมุมเพื่อให้สมองผู้เสพเกิดความสะดุดหยุดสงสัย',
      words: 'อย่าหาทำเด็ดขาดนะ...',
      example: 'อย่าหาทำเด็ดขาดนะ... ถ้าไม่อยากหน้าเด็กลง 10 ปีเพราะกินสิ่งนี้!'
    },
    {
      id: 4,
      title: '🎪 สูตรที่ 4: "พาทัวร์หลังม่าน" (เปิดความลับกระตุ้นช่อง)',
      concept: 'เปิดความน่าเอ็นดูของคอมมูนิตี้คนแอมเวย์ พาแอบดูสิ่งที่ไม่มีใครเคยเห็น',
      words: 'แอบดูวัยรุ่นแอมเวย์ทำอะไรกันตอนทุ่มนึง?!',
      example: 'เซ็นเตอร์นี้มีอะไรดี? คนอายุ 80 ถึงยอมตื่นเต้นขับรถมานั่งเรียนกันเพียบ!'
    }
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <Text style={styles.screenPageHeader}>STEP 06 / 10</Text>
      <Text style={styles.screenPageTitle}>HOOK CLIP: ประโยคกระชากใจ 3 วิแรก</Text>
      <Text style={styles.screenPageSub}>ห้ามแนะนำตัวยาวๆ ห้ามสวัสดีเป็นทางการ ให้เปิดตัวด้วยปัญหาหรือผลลัพธ์ทันทีก่อนคนดูจะกดปัดหนี!</Text>

      <View style={styles.whiteCard}>
        <Text style={styles.cardHeadline}>🗣️ เลือกสไตล์สูตรพาดหัวที่คุณอยากเรียนรู้:</Text>
        {formulas.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={[
              styles.styleSelectorButton, 
              selected === item.id && { borderColor: '#F43F5E', backgroundColor: '#FFF5F5' }
            ]}
            onPress={() => setSelected(item.id)}
          >
            <Text style={[styles.styleBtnTitle, selected === item.id && { color: '#F43F5E' }]}>
              {item.title}
            </Text>
            <Text style={styles.styleBtnDesc}>{item.concept}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.interactiveBox, { borderColor: '#F43F5E' }]}>
        <Text style={styles.interactiveBoxTitle}>📢 ตัวอย่างพารันสคริปต์สั้นของสูตรที่เลือก:</Text>
        <Text style={styles.hookKeywords}>ประโยคฮุกเปิดปาก: "{formulas[selected - 1].words}"</Text>
        <View style={styles.statusBoxContainer}>
          <Text style={styles.hookExampleText}>
            🎙️ สคริปต์พูดจริง: "{formulas[selected - 1].example}"
          </Text>
        </View>
      </View>

      <View style={styles.bottomButtonsRow}>
        <TouchableOpacity style={styles.btnActionSecondary} onPress={onBack}>
          <Text style={styles.btnActionSecondaryText}>ย้อนกลับ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnActionPrimaryHalf} onPress={onNext}>
          <Text style={styles.btnActionText}>สร้างสตอรี่บอร์ดต่อ</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ==========================================
// 📱 SCREEN 7: Storyboard Planner (3 Channels)
// ==========================================
function ScreenStoryboard({ storyboard, setStoryboard, onNext, onBack }) {
  return (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <Text style={styles.screenPageHeader}>STEP 07 / 10</Text>
      <Text style={styles.screenPageTitle}>พิมพ์เขียว "สตอรี่บอร์ด 3 ช่อง"</Text>
      <Text style={styles.screenPageSub}>ลากเส้นแบ่งกระดาษแบ่งเค้กออกเป็น 3 ส่วนหลักเพื่อจัดสัดส่วนเวลาวิดีโอไม่ให้ออกนอกทะเล</Text>

      <View style={styles.whiteCard}>
        <Text style={styles.cardHeadline}>📝 สรุปโครงสร้างแบ่งช่องเค้ก:</Text>
        
        {/* ช่องที่ 1: Hook */}
        <View style={styles.storyboardStepBox}>
          <View style={styles.storyboardHeaderBadge}>
            <Text style={styles.storyboardHeaderBadgeText}>ช่องที่ 1: เปิดตัว (Hook) | 0 - 3 วินาทีแรก</Text>
          </View>
          <Text style={styles.storyboardLabel}>ประโยคกระชากใจและวิชวล:</Text>
          <TextInput
            style={styles.storyboardInput}
            value={storyboard.hook}
            onChangeText={(text) => setStoryboard({ ...storyboard, hook: text })}
            multiline
          />
        </View>

        {/* ช่องที่ 2: Body */}
        <View style={styles.storyboardStepBox}>
          <View style={[styles.storyboardHeaderBadge, { backgroundColor: '#F0F9FF' }]}>
            <Text style={[styles.storyboardHeaderBadgeText, { color: '#0284C7' }]}>ช่องที่ 2: เนื้อหาหลัก (Body) | 4 - 45 วินาที</Text>
          </View>
          <Text style={styles.storyboardLabel}>โชว์สินค้าจริง รีวิว คาร์วอช หรือเรื่องราว:</Text>
          <TextInput
            style={styles.storyboardInput}
            value={storyboard.body}
            onChangeText={(text) => setStoryboard({ ...storyboard, body: text })}
            multiline
          />
        </View>

        {/* ช่องที่ 3: CTA */}
        <View style={styles.storyboardStepBox}>
          <View style={[styles.storyboardHeaderBadge, { backgroundColor: '#F0FDF4' }]}>
            <Text style={[styles.storyboardHeaderBadgeText, { color: '#10B981' }]}>ช่องที่ 3: ปิดท้าย (CTA) | 5 วินาทีสุดท้าย</Text>
          </View>
          <Text style={styles.storyboardLabel}>คำสั่งกระตุ้นให้กดสั่งหรือพาทัวร์มาเซ็นเตอร์:</Text>
          <TextInput
            style={styles.storyboardInput}
            value={storyboard.cta}
            onChangeText={(text) => setStoryboard({ ...storyboard, cta: text })}
            multiline
          />
        </View>
      </View>

      <View style={styles.bottomButtonsRow}>
        <TouchableOpacity style={styles.btnActionSecondary} onPress={onBack}>
          <Text style={styles.btnActionSecondaryText}>ย้อนกลับ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnActionPrimaryHalf} onPress={onNext}>
          <Text style={styles.btnActionText}>ตรวจคำเซ็นเซอร์ AI</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ==========================================
// 📱 SCREEN 8: AI Banned Words & CapCut Bg Sound Guide
// ==========================================
function ScreenBannedWords({ checked, setChecked, volume, setVolume, onNext, onBack }) {
  const bannedWords = [
    { word: 'รักษาหายขาด', safe: 'กินแล้วดีขึ้น / สุขภาพเปลี่ยนไปทางที่ดี' },
    { word: 'การันตี 100%', safe: 'จากผลลัพธ์ผู้ใช้จริงสัดส่วนใหญ่ประทับใจ' },
    { word: 'ลดน้ำหนักใน 3 วัน', safe: 'ดูแลจัดระเบียบรูปร่างอย่างปลอดภัย' },
    { word: 'ยารักษาโรค', safe: 'สารอาหารสกัด อาหารเสริม และของใช้พรีเมียม' }
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <Text style={styles.screenPageHeader}>STEP 08 / 10</Text>
      <Text style={styles.screenPageTitle}>คำต้องห้ามของ AI & ระดับความดังเสียง</Text>
      <Text style={styles.screenPageSub}>หลีกเลี่ยงกฎเหล็กคำห้ามพูดบนแพลตฟอร์มโซเชียลเพื่อไม่ให้วิดีโอโดนแบนหรือปิดกั้นยอดวิวเป็นศูนย์!</Text>

      <View style={styles.whiteCard}>
        <Text style={styles.cardHeadline}>🚨 แตะเพื่อตรวจสอบคำต้องห้ามในการทำคลิป:</Text>
        <View style={styles.wordTagContainer}>
          {bannedWords.map((item, idx) => (
            <TouchableOpacity 
              key={idx} 
              style={[styles.wordTag, checked === idx && styles.wordTagActive]}
              onPress={() => setChecked(idx)}
            >
              <Text style={[styles.wordTagText, checked === idx && styles.wordTagTextActive]}>
                🚫 {item.word}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {checked !== null && (
          <View style={styles.aiResultContainer}>
            <Text style={styles.aiResultTitle}>🤖 คำชี้แนะจากระบบ AI:</Text>
            <Text style={styles.aiResultDetail}>คำว่า <Text style={{fontWeight: 'bold', color: '#EF4444'}}>"{bannedWords[checked].word}"</Text> เป็นคำพูดที่โฆษณาเกินจริงเสี่ยงช่องบิน!</Text>
            <Text style={styles.aiResultSolution}>คำแนะนำเลี่ยงคำ: เปลี่ยนเป็นคำว่า <Text style={{fontWeight: 'bold', color: '#10B981'}}>"{bannedWords[checked].safe}"</Text> แทน</Text>
          </View>
        )}
      </View>

      <View style={[styles.interactiveBox, { borderColor: '#0284C7' }]}>
        <Text style={styles.cardHeadline}>🎵 การตั้งค่าดนตรีและระดับเสียงใน CapCut:</Text>
        <Text style={styles.bulletListItem}>• <Text style={{fontWeight: 'bold'}}>เสียงพูดหลักของเรา:</Text> ต้องปรับเป็น <Text style={{color: '#10B981', fontWeight: 'bold'}}>100% เสมอ</Text></Text>
        <Text style={styles.bulletListItem}>• <Text style={{fontWeight: 'bold'}}>ดนตรีและเสียงเพลงกระแส:</Text> ควรเบาลงเหลือ <Text style={{color: '#0284C7', fontWeight: 'bold'}}>10% - 15%</Text> ไม่ให้เพลงดังกลบเสียงพูด</Text>
        
        <View style={styles.volumeControllerRow}>
          <Text style={styles.volumeLabel}>ปรับระดับดนตรีเบื้องหลัง: {volume}%</Text>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8}}>
            <TouchableOpacity style={styles.volumeButton} onPress={() => setVolume(Math.max(0, volume - 5))}>
              <Text style={styles.volumeBtnText}>-</Text>
            </TouchableOpacity>
            <View style={styles.volumeBarBg}>
              <View style={[styles.volumeBarFill, { width: `${volume}%` }]} />
            </View>
            <TouchableOpacity style={styles.volumeButton} onPress={() => setVolume(Math.min(100, volume + 5))}>
              <Text style={styles.volumeBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.bottomButtonsRow}>
        <TouchableOpacity style={styles.btnActionSecondary} onPress={onBack}>
          <Text style={styles.btnActionSecondaryText}>ย้อนกลับ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnActionPrimaryHalf} onPress={onNext}>
          <Text style={styles.btnActionText}>ออกแบบชื่อช่อง</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ==========================================
// 📱 SCREEN 9: Dynamic Channel Name Generator Wizard
// ==========================================
function ScreenNaming({ name, setName, formula, setFormula, onNext, onBack }) {
  const formulasList = [
    { id: 1, title: 'สูตรที่ 1: [ชื่อเล่น] + [สิ่งที่ทำ / สินค้า]', desc: 'สร้างตัวตนให้คนรู้ทันทีว่ามามอบประโยชน์อะไร เช่น พี่มลคนรักสุขภาพ, เกมพาฟิต, ยายแม้นเล่าเรื่องสุขภาพ' },
    { id: 2, title: 'สูตรที่ 2: [ปัญหาลูกค้า] + โดย + [ชื่อเรา]', desc: 'เอาปัญหานำหน้า ดึงคนมาสยบความกังวล เช่น บอกลาปวดเข่ากับหมออ้อย, สูตรลับหน้าเด็กฉบับน้ามน' },
    { id: 3, title: 'สูตรที่ 3: [จุดเด่น] + [ชื่อเล่น]', desc: 'เน้นความบันเทิง อบอุ่น เป็นกันเอง เข้าถึงง่าย เช่น ยายสมวัย 80 ยังแจ๋ว, ออมสายลุย, ลุงเดชเกษียณสำราญ' }
  ];

  const generateName = () => {
    const input = name.trim() || 'แอม';
    if (formula === 1) return `${input}คนรักสุขภาพ หรือ ${input}พาฟิต`;
    if (formula === 2) return `บอกลาผิวหมองคล้ำกับ${input} หรือ สูตรลับหน้าเด็กฉบับ${input}`;
    return `วัยเก๋า${input}ยังแจ๋ว หรือ ${input}สายสุขภาพ`;
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <Text style={styles.screenPageHeader}>STEP 09 / 10</Text>
      <Text style={styles.screenPageTitle}>สูตรตั้งชื่อช่องดึงความน่าเชื่อถือ</Text>
      <Text style={styles.screenPageSub}>การตั้งชื่อช่องที่ดีคือกุญแจด่านแรกที่ทำให้ผู้ชมตัดสินใจกดติดตามคุณตั้งแต่แรกคลิก</Text>

      <View style={styles.whiteCard}>
        <Text style={styles.inputLabel}>✍️ ป้อนชื่อเล่นหรือลักษณะเด่นของคุณ:</Text>
        <TextInput
          style={styles.numericTextInput}
          value={name}
          onChangeText={setName}
          placeholder="พิมพ์ชื่อเล่น เช่น มล, อ้อย, เดช..."
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.inputLabel}>💡 เลือกแนวคิดสูตรการตลาด:</Text>
        {formulasList.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={[
              styles.formulaSelectionBox, 
              formula === item.id && styles.formulaSelectionBoxActive
            ]}
            onPress={() => setFormula(item.id)}
          >
            <Text style={[styles.formulaTitleText, formula === item.id && { color: '#F43F5E' }]}>
              {item.title}
            </Text>
            <Text style={styles.formulaDescText}>{item.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.interactiveBox, { borderColor: '#F43F5E' }]}>
        <Text style={styles.interactiveBoxTitle}>🌟 ชื่อช่องไอเดียแนะนำของคุณ:</Text>
        <Text style={styles.generatedNameResult}>{generateName()}</Text>
      </View>

      <View style={styles.bottomButtonsRow}>
        <TouchableOpacity style={styles.btnActionSecondary} onPress={onBack}>
          <Text style={styles.btnActionSecondaryText}>ย้อนกลับ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnActionPrimaryHalf} onPress={onNext}>
          <Text style={styles.btnActionText}>ไปรับการบ้านปิดคลาส</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ==========================================
// 📱 SCREEN 10: Homework & Video Countdown Timer Simulator
// ==========================================
function ScreenChecklist({ checklist, setChecklist, recordingSeconds, isRecording, setIsRecording, setRecordingSeconds, onStartOver, onBack }) {
  const toggleCheck = (key) => {
    setChecklist({ ...checklist, [key]: !checklist[key] });
  };

  const score = Object.values(checklist).filter(Boolean).length;

  return (
    <ScrollView contentContainerStyle={styles.scrollPadding}>
      <Text style={styles.screenPageHeader}>STEP 10 / 10</Text>
      <Text style={styles.screenPageTitle}>ตรวจสอบคุณภาพ & การบ้านปิดห้องเรียน</Text>
      <Text style={styles.screenPageSub}>เช็คความสม่ำเสมอในการลงคอนเทนต์ และบันทึกส่งคลิปการบ้านเพื่อสร้างความมั่นใจจริง</Text>

      {/* 📝 การบ้านประจำบทเรียน */}
      <View style={styles.homeworkBannerBox}>
        <Text style={styles.homeworkBannerTitle}>📝 การบ้านผู้ร่วมห้องเรียนซูม:</Text>
        <Text style={styles.homeworkBannerContent}>"ให้อัดคลิปวิดีโอคู่กับสินค้าแอมเวย์ที่คุณชื่นชอบ 1 ชิ้น พูดเล่าเรื่องความยาว 60-80 วินาทีตามทริกพาดหัว Hook และสตอรี่บอร์ด 3 ช่อง แล้วกดส่งเข้ามาในกลุ่มไลน์"</Text>
      </View>

      {/* ⏱️ เครื่องจำลองอัดคลิปการบ้าน */}
      <View style={[styles.interactiveBox, { borderColor: '#10B981' }]}>
        <Text style={styles.interactiveBoxTitle}>⏱️ ตัวช่วยนับเวลาซ้อมส่งการบ้าน (เป้าหมาย 60 - 80 วินาที):</Text>
        <View style={styles.timerContainer}>
          <Text style={[styles.timerValue, (recordingSeconds >= 60 && recordingSeconds <= 80) ? { color: '#10B981' } : { color: '#F43F5E' }]}>
            {recordingSeconds} วินาที
          </Text>
          <Text style={styles.timerHint}>
            {recordingSeconds < 60 ? '⏱️ ยังไม่ถึงเกณฑ์ขั้นต่ำ 60 วินาที' : 
             recordingSeconds <= 80 ? '✅ ยอดเยี่ยมอยู่ในกรอบวินาทีทองทองคำ (60-80s)' : 
             '⚠️ ยาวเกินไปแล้ว แนะนำตัดกระชับออกใน CapCut'}
          </Text>

          <View style={{flexDirection: 'row', gap: 12, marginTop: 12}}>
            <TouchableOpacity 
              style={[styles.timerButton, isRecording ? { backgroundColor: '#EF4444' } : { backgroundColor: '#10B981' }]} 
              onPress={() => setIsRecording(!isRecording)}
            >
              <Text style={{color: '#FFF', fontWeight: 'bold'}}>{isRecording ? 'หยุดนับ ⏸️' : 'เริ่มจับเวลา 🎙️'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.timerButton, { backgroundColor: '#E5E7EB' }]} onPress={() => { setIsRecording(false); setRecordingSeconds(0); }}>
              <Text style={{color: '#4B5563', fontWeight: 'bold'}}>รีเซ็ต 🔄</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={[styles.interactiveBox, { borderColor: '#0284C7' }]}>
        <Text style={styles.interactiveBoxTitle}>📊 คะแนนวิเคราะห์สัดส่วนความพร้อมวิดีโอสั้น: {score * 20}%</Text>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${score * 20}%` }]} />
        </View>

        <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleCheck('hook')}>
          <Text style={styles.checkboxIcon}>{checklist.hook ? '✅' : '⬜'}</Text>
          <Text style={[styles.checkboxLabel, checklist.hook && styles.checkedLabel]}>มีพาดหัวกระชากใจด้วยสูตร 3 วิแรก (ห้ามสวัสดียาว)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleCheck('audio')}>
          <Text style={styles.checkboxIcon}>{checklist.audio ? '✅' : '⬜'}</Text>
          <Text style={[styles.checkboxLabel, checklist.audio && styles.checkedLabel]}>อัตราความดังพูดโดดเด่น เพลงคลอระดับ 10% - 15%</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleCheck('caption')}>
          <Text style={styles.checkboxIcon}>{checklist.caption ? '✅' : '⬜'}</Text>
          <Text style={[styles.checkboxLabel, checklist.caption && styles.checkedLabel]}>ใส่ Auto Captions ซับไตเติลภาษาไทย และเลี่ยงคีย์ห้าม AI แบน</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleCheck('export')}>
          <Text style={styles.checkboxIcon}>{checklist.export ? '✅' : '⬜'}</Text>
          <Text style={[styles.checkboxLabel, checklist.export && styles.checkedLabel]}>ตั้งค่าความละเอียดส่งออก 1080p และเฟรมเรต 60 fps ในแอป</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleCheck('hashtag')}>
          <Text style={styles.checkboxIcon}>{checklist.hashtag ? '✅' : '⬜'}</Text>
          <Text style={[styles.checkboxLabel, checklist.hashtag && styles.checkedLabel]}>ติดกลุ่มแฮชแท็กหลักล้านพารีวิวดันช่องเป็นที่รู้จัก</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomButtonsRow}>
        <TouchableOpacity style={styles.btnActionSecondary} onPress={onBack}>
          <Text style={styles.btnActionSecondaryText}>ย้อนกลับ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnRestartAction} onPress={onStartOver}>
          <Text style={styles.btnRestartText}>กลับหน้าต้อนรับ 🔄</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// =========================================================================
// 🎨 BRIGHT PASTEL PLAYFUL STYLING SHEET
// =========================================================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB', // คลีน พรีเมียม สบายตา
  },
  hudNavbar: {
    backgroundColor: '#FFFFFF',
    paddingTop: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 3,
  },
  hudBrand: {
    color: '#0284C7', // Sky Blue
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 1.5,
  },
  hudNavbarScroll: {
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  hudIndicatorDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  hudIndicatorActive: {
    backgroundColor: '#0284C7',
    borderColor: '#0284C7',
  },
  hudIndicatorPassed: {
    backgroundColor: '#F43F5E', // Warm Coral
    borderColor: '#F43F5E',
  },
  hudIndicatorText: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: 'bold',
  },
  hudIndicatorTextActive: {
    color: '#FFFFFF',
  },
  screenWrapper: {
    flex: 1,
  },
  scrollPadding: {
    padding: 20,
    paddingBottom: 40,
  },
  heroGlowSection: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  playfulBadge: {
    backgroundColor: '#FFF1F2', 
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  playfulBadgeText: {
    color: '#F43F5E',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 34,
  },
  skyAccentText: {
    color: '#0284C7',
  },
  heroSub: {
    fontSize: 13,
    color: '#4B5563',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 18,
    paddingHorizontal: 10,
  },
  whiteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeadline: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  cardSubText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 14,
  },
  styleSelectorButton: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  styleSelectorButtonActive: {
    backgroundColor: '#F0F9FF',
    borderColor: '#0284C7',
  },
  styleBtnTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
  },
  styleBtnDesc: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  activeStyleText: {
    color: '#0284C7',
  },
  activeStyleTextDesc: {
    color: '#475569',
  },
  screenPageHeader: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#F43F5E',
    letterSpacing: 1,
    marginBottom: 6,
  },
  screenPageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
  },
  screenPageSub: {
    fontSize: 13,
    color: '#4B5563',
    marginTop: 6,
    marginBottom: 20,
    lineHeight: 18,
  },
  downloadButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  btnDownloadStore: {
    flex: 0.48,
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 6,
  },
  btnDownloadStoreText: {
    color: '#1F2937',
    fontSize: 11,
    fontWeight: 'bold',
  },
  rowTwoColumn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  specWhiteCard: {
    flex: 0.48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  specTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 10,
  },
  specDesc: {
    fontSize: 12,
    color: '#0284C7',
    marginTop: 6,
    fontWeight: 'bold',
  },
  specHint: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 4,
  },
  bulletListItem: {
    color: '#4B5563',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 10,
  },
  interactiveBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 3,
  },
  interactiveBoxTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  switchControlRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchControlTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
  },
  switchControlSub: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  statusBoxContainer: {
    backgroundColor: '#F9FAFB',
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  statusBoxText: {
    fontSize: 11,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  featureItemRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  featureItemNumber: {
    backgroundColor: '#E0F2FE',
    color: '#0284C7',
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: 'bold',
    fontSize: 12,
    marginRight: 12,
    overflow: 'hidden',
  },
  featureItemTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  featureItemDesc: {
    fontSize: 12,
    color: '#4B5563',
    lineHeight: 16,
  },
  inputLabel: {
    fontSize: 13,
    color: '#111827',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  numericTextInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    color: '#111827',
    padding: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
  },
  calculatorVisualResult: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  calcResultLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  calcResultVolume: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0284C7',
    marginVertical: 4,
  },
  calcResultCap: {
    fontSize: 13,
    color: '#111827',
  },
  simulatedBucketGraphic: {
    width: '100%',
    height: 60,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  simulatedWaterFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(2, 132, 199, 0.25)',
  },
  simulatedBucketText: {
    color: '#1F2937',
    fontSize: 11,
    fontWeight: 'bold',
    zIndex: 1,
  },
  stepDemoBox: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F43F5E',
    marginBottom: 6,
  },
  demoContent: {
    color: '#4B5563',
    fontSize: 13,
    lineHeight: 20,
  },
  hookKeywords: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F43F5E',
    marginBottom: 6,
  },
  hookExampleText: {
    fontSize: 13,
    color: '#1F2937',
    lineHeight: 20,
  },
  storyboardStepBox: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    backgroundColor: '#F9FAFB',
  },
  storyboardHeaderBadge: {
    backgroundColor: '#FFF1F2',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  storyboardHeaderBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#F43F5E',
  },
  storyboardLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4B5563',
    marginBottom: 6,
  },
  storyboardInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 8,
    fontSize: 13,
    color: '#111827',
    minHeight: 50,
  },
  wordTagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 14,
  },
  wordTag: {
    backgroundColor: '#FFF1F2',
    borderColor: '#FECDD3',
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  wordTagActive: {
    backgroundColor: '#F43F5E',
    borderColor: '#F43F5E',
  },
  wordTagText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: 'bold',
  },
  wordTagTextActive: {
    color: '#FFFFFF',
  },
  aiResultContainer: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
  },
  aiResultTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#EF4444',
    marginBottom: 4,
  },
  aiResultDetail: {
    fontSize: 12,
    color: '#4B5563',
    marginBottom: 4,
  },
  aiResultSolution: {
    fontSize: 12,
    color: '#10B981',
  },
  volumeControllerRow: {
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 12,
  },
  volumeLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  volumeButton: {
    backgroundColor: '#E5E7EB',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  volumeBtnText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#1F2937',
  },
  volumeBarBg: {
    flex: 1,
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
  },
  volumeBarFill: {
    height: '100%',
    backgroundColor: '#0284C7',
    borderRadius: 3,
  },
  formulaSelectionBox: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  formulaSelectionBoxActive: {
    backgroundColor: '#FFF1F2',
    borderColor: '#F43F5E',
  },
  formulaTitleText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  formulaDescText: {
    fontSize: 11,
    color: '#6B7280',
    lineHeight: 16,
  },
  generatedNameResult: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F43F5E',
    textAlign: 'center',
    marginVertical: 10,
  },
  homeworkBannerBox: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  homeworkBannerTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D97706',
    marginBottom: 6,
  },
  homeworkBannerContent: {
    fontSize: 13,
    color: '#78350F',
    lineHeight: 18,
  },
  timerContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  timerValue: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#F43F5E',
  },
  timerHint: {
    fontSize: 12,
    color: '#6B7280',
    marginVertical: 6,
  },
  timerButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 3,
    marginBottom: 14,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#F43F5E',
    borderRadius: 3,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  checkboxIcon: {
    fontSize: 14,
    marginRight: 10,
  },
  checkboxLabel: {
    fontSize: 12,
    color: '#4B5563',
    flex: 1,
  },
  checkedLabel: {
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  hashtagCardText: {
    color: '#0284C7',
    fontWeight: 'bold',
    fontSize: 13,
  },
  btnPlayfulCoral: {
    backgroundColor: '#F43F5E',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#F43F5E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  btnPlayfulCoralText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  btnDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
  },
  btnActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  btnActionSecondary: {
    flex: 0.8,
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  btnActionSecondaryText: {
    color: '#4B5563',
    fontSize: 14,
    fontWeight: 'bold',
  },
  btnActionPrimaryHalf: {
    flex: 1.2,
    backgroundColor: '#0284C7',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  bottomButtonsRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  btnRestartAction: {
    flex: 1.2,
    backgroundColor: '#F43F5E',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#F43F5E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  btnRestartText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  btnToggleClean: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 12,
  },
  btnToggleText: {
    color: '#0284C7',
    fontSize: 12,
    fontWeight: 'bold',
  },
  simulatedVideoMonitor: {
    height: 100,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  carStateClean: {
    alignItems: 'center',
  },
  carStateDirty: {
    alignItems: 'center',
  },
  carStateText: {
    color: '#0284C7',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  carStateSub: {
    color: '#4B5563',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 4,
  },
});