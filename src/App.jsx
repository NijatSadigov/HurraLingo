import FeedbackModal from './components/FeedbackModal'
import FooterNav from './components/FooterNav'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import Step1LanguageFormat from './steps/Step1LanguageFormat'
import Step2ContentOptions from './steps/Step2ContentOptions'
import Step3TopicMaterials from './steps/Step3TopicMaterials'
import Step4Review from './steps/step4/Step4Review'
import { WizardProvider, useWizard } from './wizard/WizardContext'

const SCREENS = {
  1: Step1LanguageFormat,
  2: Step2ContentOptions,
  3: Step3TopicMaterials,
  4: Step4Review,
}

function Shell() {
  const { step, status } = useWizard()
  const Screen = SCREENS[step]
  const showFooter = !(step === 4 && status !== 'form')

  return (
    <div className="flex min-h-[840px] bg-app font-sans text-ink">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <div className="flex-1 overflow-y-auto px-11 pt-7 pb-10">
          <Screen />
        </div>
        {showFooter && <FooterNav />}
      </main>
      <FeedbackModal />
    </div>
  )
}

export default function App() {
  return (
    <WizardProvider>
      <Shell />
    </WizardProvider>
  )
}
