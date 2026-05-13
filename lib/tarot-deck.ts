export type TarotCard = {
  name: string;
  arcana: "major" | "minor";
  suit?: "cups" | "pentacles" | "swords" | "wands";
  symbol: string;
  upright: string;
  reversed: string;
};

export type DrawnCard = {
  card: TarotCard;
  position: "Past" | "Present" | "Future";
  reversed: boolean;
};

export const TAROT_DECK: TarotCard[] = [
  // Major Arcana
  { name: "The Fool", arcana: "major", symbol: "✦", upright: "new beginnings, innocence, leap of faith, freedom", reversed: "recklessness, hesitation, naivety, fear of the unknown" },
  { name: "The Magician", arcana: "major", symbol: "✶", upright: "manifestation, willpower, skill, confidence", reversed: "manipulation, illusion, untapped potential, deceit" },
  { name: "The High Priestess", arcana: "major", symbol: "☽", upright: "intuition, mystery, inner voice, the subconscious", reversed: "secrets withheld, ignored intuition, confusion, surface only" },
  { name: "The Empress", arcana: "major", symbol: "♀", upright: "abundance, sensuality, nurturing love, fertility", reversed: "creative block, dependence, smothering, self-neglect" },
  { name: "The Emperor", arcana: "major", symbol: "♂", upright: "authority, structure, stability, protector", reversed: "control, rigidity, domination, lack of discipline" },
  { name: "The Hierophant", arcana: "major", symbol: "☩", upright: "tradition, commitment, shared values, guidance", reversed: "rebellion, unconventional path, restriction, dogma" },
  { name: "The Lovers", arcana: "major", symbol: "♡", upright: "soulmate connection, choice, alignment, union", reversed: "imbalance, broken trust, misalignment, indecision" },
  { name: "The Chariot", arcana: "major", symbol: "⛛", upright: "determination, victory through will, momentum, focus", reversed: "lost direction, scattered effort, aggression, stalled" },
  { name: "Strength", arcana: "major", symbol: "∞", upright: "courage, compassion, gentle power, inner calm", reversed: "self-doubt, weakness, raw emotion, insecurity" },
  { name: "The Hermit", arcana: "major", symbol: "✧", upright: "soul searching, solitude, inner guidance, reflection", reversed: "isolation, loneliness, withdrawal, lost in thought" },
  { name: "Wheel of Fortune", arcana: "major", symbol: "☸", upright: "destiny, change, turning point, cycles", reversed: "resistance, bad luck, broken cycles, delays" },
  { name: "Justice", arcana: "major", symbol: "⚖", upright: "truth, fairness, karma, cause and effect", reversed: "injustice, dishonesty, avoiding accountability, bias" },
  { name: "The Hanged Man", arcana: "major", symbol: "☥", upright: "surrender, new perspective, pause, letting go", reversed: "stalling, resistance, martyrdom, indecision" },
  { name: "Death", arcana: "major", symbol: "✝", upright: "transformation, ending, rebirth, release", reversed: "fear of change, clinging, stagnation, slow transition" },
  { name: "Temperance", arcana: "major", symbol: "☯", upright: "balance, patience, moderation, healing", reversed: "imbalance, excess, impatience, misalignment" },
  { name: "The Devil", arcana: "major", symbol: "⛧", upright: "attachment, addiction, shadow self, materialism", reversed: "breaking free, awareness, reclaiming power, release" },
  { name: "The Tower", arcana: "major", symbol: "⚡", upright: "sudden upheaval, revelation, awakening, collapse", reversed: "avoided disaster, fear of change, delayed truth, denial" },
  { name: "The Star", arcana: "major", symbol: "★", upright: "hope, renewal, healing, faith restored", reversed: "lost faith, discouragement, disconnection, despair" },
  { name: "The Moon", arcana: "major", symbol: "☾", upright: "intuition, illusion, deep feelings, the unknown", reversed: "clarity emerges, fear lifted, hidden truths, confusion ends" },
  { name: "The Sun", arcana: "major", symbol: "☀", upright: "joy, success, vitality, warmth, love returned", reversed: "temporary clouds, dimmed enthusiasm, overconfidence, delays" },
  { name: "Judgement", arcana: "major", symbol: "♎", upright: "awakening, calling, self-evaluation, rebirth", reversed: "self-doubt, ignored calling, harsh judgement, regret" },
  { name: "The World", arcana: "major", symbol: "◯", upright: "completion, fulfillment, wholeness, accomplishment", reversed: "incomplete chapter, lack of closure, shortcuts, stagnation" },

  // Cups — emotions, love, relationships
  { name: "Ace of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "new love, emotional opening, intuitive flow, deep connection", reversed: "emotional blockage, repressed feelings, missed connection" },
  { name: "Two of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "mutual attraction, partnership, soulmate energy, harmony", reversed: "imbalance, broken trust, miscommunication, distance" },
  { name: "Three of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "celebration, friendship, joyful gatherings, community", reversed: "third party interference, overindulgence, gossip" },
  { name: "Four of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "apathy, contemplation, taking love for granted", reversed: "awareness returning, accepting an offer, new opportunity" },
  { name: "Five of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "grief, regret, focus on loss", reversed: "moving on, acceptance, forgiveness, recovery" },
  { name: "Six of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "nostalgia, reunion with the past, sweet memories, innocence", reversed: "stuck in the past, refusal to grow, outdated patterns" },
  { name: "Seven of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "choices, fantasies, illusion, opportunities", reversed: "clarity, decision made, reality check" },
  { name: "Eight of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "walking away, seeking meaning, emotional departure", reversed: "fear of leaving, holding on to what hurts" },
  { name: "Nine of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "wish fulfilled, emotional satisfaction, contentment", reversed: "shallow happiness, unmet wishes, inner dissatisfaction" },
  { name: "Ten of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "lasting happiness, family love, harmonious bond, lifelong love", reversed: "broken home, disconnection, unmet expectations" },
  { name: "Page of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "surprise message, sweet gesture, creative inspiration", reversed: "emotional immaturity, blocked creativity, mood swings" },
  { name: "Knight of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "romantic pursuit, charm, idealism, a proposal", reversed: "moodiness, unrealistic promises, jealousy" },
  { name: "Queen of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "deep empathy, emotional intelligence, intuitive love", reversed: "emotional overwhelm, codependence, insecurity" },
  { name: "King of Cups", arcana: "minor", suit: "cups", symbol: "♢", upright: "emotional mastery, calm devotion, wise lover", reversed: "manipulation, mood instability, emotional coldness" },

  // Pentacles — material, body, long-term partnership
  { name: "Ace of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "new opportunity, prosperity, grounded beginnings", reversed: "missed chance, scarcity mindset, delays" },
  { name: "Two of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "balance, juggling, adaptability", reversed: "overwhelm, disorganization, dropping the ball" },
  { name: "Three of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "teamwork, building together, shared craft", reversed: "lack of cooperation, disharmony, mismatched effort" },
  { name: "Four of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "security, holding tight, conservation", reversed: "letting go, generosity, releasing fear" },
  { name: "Five of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "hardship, feeling left out, financial strain on love", reversed: "recovery, asking for help, end of struggle" },
  { name: "Six of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "generosity, fair exchange, support given/received", reversed: "imbalance, debt, strings attached" },
  { name: "Seven of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "patient investment, slow growth, long-term love", reversed: "impatience, wasted effort, lack of reward" },
  { name: "Eight of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "dedication, refining a skill, working on yourself", reversed: "stagnation, lack of focus, half-hearted effort" },
  { name: "Nine of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "self-sufficiency, refined enjoyment, independence in love", reversed: "loneliness, financial dependence, shallow luxury" },
  { name: "Ten of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "legacy, family, marriage, deep stability", reversed: "family conflict, financial loss, fragile foundation" },
  { name: "Page of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "new study, exciting prospect, steady learner", reversed: "procrastination, lack of progress, missed lessons" },
  { name: "Knight of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "loyalty, reliability, slow but sure commitment", reversed: "boredom, stagnation, stubbornness" },
  { name: "Queen of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "nurturing, abundant, practical love, devoted partner", reversed: "smothering, self-neglect, work-life imbalance" },
  { name: "King of Pentacles", arcana: "minor", suit: "pentacles", symbol: "✪", upright: "provider, established love, generosity, success", reversed: "materialism, stinginess, control through money" },

  // Swords — thoughts, communication, conflict
  { name: "Ace of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "breakthrough, clarity, truth revealed", reversed: "confusion, lies, blocked thinking" },
  { name: "Two of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "stalemate, hard choice, avoiding truth", reversed: "indecision lifts, truth confronted, choosing sides" },
  { name: "Three of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "heartbreak, painful truth, separation", reversed: "healing, forgiveness, releasing pain" },
  { name: "Four of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "rest, recovery, pause from drama", reversed: "burnout, restlessness, unfinished healing" },
  { name: "Five of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "conflict, hollow victory, ego battles", reversed: "reconciliation, putting down weapons, walking away wisely" },
  { name: "Six of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "moving on, transition, smoother waters ahead", reversed: "stuck, unresolved baggage, resistance to change" },
  { name: "Seven of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "deception, sneaking, hidden agenda, betrayal", reversed: "coming clean, exposed lies, breaking patterns" },
  { name: "Eight of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "self-imposed limits, victim mindset, mental trap", reversed: "freedom, perspective shift, breaking free" },
  { name: "Nine of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "anxiety, nightmares, worry, overthinking", reversed: "relief, light at end of tunnel, releasing worry" },
  { name: "Ten of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "painful ending, rock bottom, betrayal", reversed: "recovery beginning, the worst is over, rising again" },
  { name: "Page of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "curiosity, sharp words, gossip, new ideas", reversed: "carelessness, harsh tongue, immature drama" },
  { name: "Knight of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "fast pursuit, bold action, intensity, impulsive love", reversed: "recklessness, burnout, aggressive pursuit" },
  { name: "Queen of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "honest communication, independent partner, clear boundaries", reversed: "cold, harsh, overly critical" },
  { name: "King of Swords", arcana: "minor", suit: "swords", symbol: "✣", upright: "intellectual partner, fair, principled, mature mind", reversed: "manipulation, tyranny of logic, cold reasoning" },

  // Wands — passion, energy, chemistry
  { name: "Ace of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "spark, passion ignites, chemistry, new attraction", reversed: "delayed passion, hesitation, fizzled spark" },
  { name: "Two of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "planning a future, decision point, partnership choice", reversed: "fear of unknown, playing it safe, lost vision" },
  { name: "Three of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "expansion, looking ahead, long-distance love", reversed: "delays, blocked plans, narrow vision" },
  { name: "Four of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "celebration, homecoming, engagement, harmony", reversed: "transition, instability at home, postponed celebration" },
  { name: "Five of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "petty conflict, competition, friction, tension", reversed: "resolution, avoidance, internal struggle" },
  { name: "Six of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "victory, recognition, public love, success", reversed: "fall from grace, ego defeat, private setback" },
  { name: "Seven of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "standing your ground, defending love, conviction", reversed: "overwhelm, giving up, yielding ground" },
  { name: "Eight of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "rapid movement, sudden message, fast progress in love", reversed: "delays, miscommunication, frustration" },
  { name: "Nine of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "perseverance, last push, guarded heart", reversed: "exhaustion, paranoia, walls too high" },
  { name: "Ten of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "burden, carrying too much, weight on the relationship", reversed: "release, delegation, letting go of what's too heavy" },
  { name: "Page of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "flirtation, exciting news, free spirit", reversed: "all flash no follow-through, immaturity, lost spark" },
  { name: "Knight of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "passionate pursuer, adventure, fiery love", reversed: "impulsivity, hot-and-cold, recklessness" },
  { name: "Queen of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "confident, magnetic, warm, charismatic lover", reversed: "jealousy, insecurity, attention-seeking" },
  { name: "King of Wands", arcana: "minor", suit: "wands", symbol: "✦", upright: "natural leader, bold partner, visionary love", reversed: "domineering, ego, impatience" },
];

export function drawThreeCards(): DrawnCard[] {
  const positions: Array<DrawnCard["position"]> = ["Past", "Present", "Future"];
  const indices = new Set<number>();
  while (indices.size < 3) {
    indices.add(Math.floor(Math.random() * TAROT_DECK.length));
  }
  return Array.from(indices).map((i, idx) => ({
    card: TAROT_DECK[i],
    position: positions[idx],
    reversed: Math.random() < 0.35,
  }));
}
