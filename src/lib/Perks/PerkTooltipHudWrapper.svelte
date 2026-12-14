<script lang="ts">
  import type { Perk } from '../Stores/types'
  import PerkTooltipHud from './PerkTooltipHud.svelte'

  let {
    actorType = 'killer',
    killerPerkId = 'Corrupt_Intervention',
    survivorPerkId = 'Adrenaline',
    mobileMode = false,
    disabled = false
  }: {
    actorType?: Perk['actor']
    killerPerkId?: string
    survivorPerkId?: string
    mobileMode?: boolean
    disabled?: boolean
  } = $props()

  const hoveredPerk = $derived({
    id: actorType === 'killer' ? killerPerkId : survivorPerkId,
    actor: actorType
  })
</script>

<PerkTooltipHud {hoveredPerk} {mobileMode} {disabled} />
