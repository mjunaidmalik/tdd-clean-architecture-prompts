/* ─── 1. Glob-import every prompt .md as raw text ─── */
const raw = import.meta.glob('../prompts/**/*.md', { as: 'raw', eager: true })

/* ─── 2. Parse "01.2-command-handler-tests.md" → { seq, phase, slug } ─── */
function parseName(path) {
  const file  = path.split('/').pop()
  const m     = file.match(/^(\d+)\.(\d+)-(.+)\.md$/)
  if (!m) return null
  return { phase: Number(m[1]), seq: `${m[1]}.${m[2]}`, slug: m[3], file }
}

/* ─── 3. Per-prompt UI metadata ─── */
const META = {
  'domain-entity-tests':           { title: 'Domain Entity — Write Tests (RED)',          tag: 'Unit Test',        desc: 'xUnit tests for a domain entity with invariants. No mocks — pure state verification.' },
  'domain-entity-implement':       { title: 'Implement Entity (GREEN Phase)',            tag: 'Implementation',   desc: 'Minimum production code to turn the RED entity tests GREEN.' },
  'domain-valueobject':            { title: 'Value Object — Full Red / Green',           tag: 'Unit Test + Impl', desc: 'Tests invariants, equality and immutability. Generates both test + implementation.' },
  'command-handler-tests':         { title: 'Command Handler — Write Tests (RED)',       tag: 'Unit Test',        desc: 'MediatR ICommandHandler tests. Mocks repository via NSubstitute, verifies interactions.' },
  'command-handler-implement':     { title: 'Implement Command Handler (GREEN)',         tag: 'Implementation',   desc: 'GREEN phase — handler code that satisfies the RED command tests.' },
  'query-handler':                 { title: 'Query Handler — Full Red / Green',          tag: 'Unit Test + Impl', desc: 'Full TDD cycle for a read-only MediatR query with DTO projection.' },
  'fluent-validation':             { title: 'FluentValidation Validator',               tag: 'Unit Test + Impl', desc: 'Tests each rule via TestValidate(). No mocks. Boundaries via [Theory].' },
  'repository-integration-tests':  { title: 'Repository — Integration Tests',           tag: 'Integration Test', desc: 'EF Core In-Memory. Seeds data, asserts CRUD persistence.' },
  'ef-core-configuration':         { title: 'EF Core Entity Configuration',             tag: 'Unit Test + Impl', desc: 'Tests schema constraints via model-metadata inspection.' },
  'controller-unit-tests':         { title: 'Controller — Unit Tests',                  tag: 'Unit Test',        desc: 'Mocks IMediator, verifies HTTP status codes. No WebApplicationFactory.' },
  'minimal-api-endpoint':          { title: 'Minimal API Endpoint — Unit Tests',        tag: 'Unit Test',        desc: 'Same pattern as controller tests, adapted for .NET Minimal APIs.' },
  'feature-slice-e2e':             { title: 'Feature Slice — E2E Integration',          tag: 'Integration Test', desc: 'WebApplicationFactory + Testcontainers. Real HTTP against real SQL Server.' },
  'coverage-audit':                { title: 'Test Coverage Gap Audit',                  tag: 'Audit',            desc: 'Identifies every untested path, then generates the missing tests.' },
  'refactor-testability':          { title: 'Refactor for Testability',                 tag: 'Refactor',         desc: 'Extracts interfaces, injects IClock/IGuidProvider, splits god classes.' },
  'test-data-builder':             { title: 'Test Data Builder / Factory',              tag: 'Utility',          desc: 'Fluent builder with Bogus defaults. Kills repetitive Arrange code.' },
}

/* ─── 4. Phase-level metadata ─── */
const PHASE_META = [
  { title: 'Domain Entity & Value Objects',       style: 'detroit',     color: '#6366f1', desc: 'Inside-Out · Detroit School · Pure logic, zero mocks' },
  { title: 'Application Use Case (CQRS)',        style: 'london',      color: '#8b5cf6', desc: 'Outside-In · London School · Mock collaborators, verify behaviour' },
  { title: 'Infrastructure & Repository',        style: 'integration', color: '#a855f7', desc: 'Integration Tests · EF Core In-Memory · Real persistence' },
  { title: 'API Endpoint / Controller',          style: 'london',      color: '#c026d3', desc: 'Outside-In · London School · Mock MediatR, verify HTTP contracts' },
  { title: 'Full-Stack Integration (E2E Slice)', style: 'integration', color: '#d946ef', desc: 'WebApplicationFactory · Testcontainers · Real HTTP + real DB' },
  { title: 'Cross-Cutting & Refactor',           style: 'utility',     color: '#e879f9', desc: 'Reusable utilities · coverage gaps · refactor helpers' },
]

/* ─── 5. Assemble & export ─── */
const entries = Object.entries(raw)
  .map(([path, content]) => {
    const p = parseName(path)
    if (!p) return null
    const m = META[p.slug]
    if (!m) return null
    return { ...p, content, ...m }
  })
  .filter(Boolean)
  .sort((a, b) => a.seq.localeCompare(b.seq))

export const PHASES = PHASE_META.map((pm, i) => ({
  id: i,
  label: `Phase ${i + 1}`,
  ...pm,
  prompts: entries.filter(e => e.phase === i + 1),
}))

export const STACK = [
  { label: 'Template',    value: 'Jason Taylor Clean Architecture', reason: 'Most adopted .NET template. Native CQRS/MediatR. Aligns with multi-tenant SaaS.' },
  { label: 'Test FW',     value: 'xUnit',                           reason: '.NET Core default. Parallel by default. 332 M+ downloads.' },
  { label: 'Mocking',     value: 'NSubstitute',                     reason: 'No .Object / .Setup noise. No SponsorLink controversy.' },
  { label: 'Assertions',  value: 'FluentAssertions v7',             reason: 'Best failure messages. Fully open-source (v7). Natural-language reads.' },
  { label: 'TDD Style',   value: 'Hybrid (Detroit + London)',       reason: 'Detroit for Domain (state). London for Application+ (behaviour).' },
  { label: 'Integration', value: 'WebAppFactory + Testcontainers',  reason: 'Microsoft standard. Real DB in Docker. Genuine E2E confidence.' },
]
