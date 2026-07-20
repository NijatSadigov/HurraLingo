import { useWizard } from '../../wizard/WizardContext'
import ApprovedPhase from './ApprovedPhase'
import LoadingPhase from './LoadingPhase'
import PreviewPhase from './PreviewPhase'
import ReviewForm from './ReviewForm'

const PHASES = {
  form: ReviewForm,
  loading: LoadingPhase,
  preview: PreviewPhase,
  approved: ApprovedPhase,
}

export default function Step4Review() {
  const { status } = useWizard()
  const Phase = PHASES[status] ?? ReviewForm

  return (
    <div className="ef-fade max-w-[840px]">
      <Phase />
    </div>
  )
}
