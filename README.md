# Resume Analyzer

An ATS (Applicant Tracking System) resume workflow driven by [Claude Code](https://claude.com/claude-code).
Drop in your current resume and Claude, acting as an ATS expert, analyzes it, builds an
ATS-optimized base resume, and creates tailored copies for specific job postings, each with
a report explaining what changed and why.

The behavior is defined in [`CLAUDE.md`](./CLAUDE.md), which Claude Code reads automatically.
You can fork this repo, replace the resume in `old/` with your own, and get comparable results.

## Prerequisites

- [Claude Code](https://claude.com/claude-code) installed and signed in.
- `git` and a web browser (to view and print resumes to PDF).
- Optional: a headless Chromium (`chromium`) so Claude can measure page layout during
  verification. Any modern browser works for viewing.

## Pull the repo

```bash
git clone https://github.com/cmdrumright/resume-analyzer.git
cd resume-analyzer
```

If you want your own copy to track your own resume, fork it on GitHub first, then clone your
fork instead.

## Quick start: analyze a resume

1. Put your current resume in the `old/` folder (any format: HTML, PDF text, Markdown, or
   the JavaScript-driven template used here).
2. Open the project in Claude Code:
   ```bash
   claude
   ```
3. Ask it to analyze:
   ```
   analyze my resume
   ```
   Claude reads everything in `old/` and reports ATS problems grouped as format/parseability,
   content, and strengths. It will ask you a few questions (correct contact details, output
   format, any real metrics) before writing anything. It will not invent facts.
4. Have it build the ATS-optimized base:
   ```
   build my base resume
   ```
   The result lands in `base/`.

## Tailor for job postings

1. Add postings to [`postings.md`](./postings.md). Copy the template block in that file,
   paste in the job link and (ideally) the full description, and set `Status: todo`.
2. Ask Claude:
   ```
   check the postings and create missing resumes
   ```
   For each `todo` posting it creates an `[Employer - Position]/` folder containing a copy of
   the base resume tailored to that posting's language, plus a `TAILORING-REPORT.md`
   explaining every change, the ATS rationale, and a keyword-coverage map.

## View and print (important)

The resumes are HTML that render their content with JavaScript, styled to print as clean A4
pages. To produce a file you can submit:

1. Open the resume's `index.html` in a browser (for example `base/index.html`). Serving it
   locally avoids browser restrictions on module scripts:
   ```bash
   python3 -m http.server 8000
   # then open http://localhost:8000/base/index.html
   ```
2. Print to PDF from the browser (Ctrl/Cmd+P, "Save as PDF").
3. **Submit the PDF, never the raw `.html` file.** An ATS does not run JavaScript, so the raw
   HTML reads as nearly blank. The printed PDF contains the real text.

## Folder structure

```
./
├── old/                     # Your starting resume
├── base/                    # The ATS-optimized base resume Claude builds
├── [Employer - Position]/   # Tailored resume + TAILORING-REPORT.md per posting
├── postings.md              # Job postings you want tailored resumes for
├── CLAUDE.md                # The rules and workflow Claude follows
└── README.md                # This file
```

## How it stays ATS-safe

Claude follows the rules in `CLAUDE.md`, including:

- Single-column layout with standard section headings so parsers read it correctly.
- Keyword-rich Summary and Skills sections drawn only from true experience.
- No fabricated facts, no em dashes, two pages maximum.
- Self-contained A4 page sizing that does not break if a CDN is slow or offline.
- Layout verification that measures each page's content height so nothing spills past the
  page, accounting for substituted fonts.

## Make it your own

Fork the repo, clear out `old/` and drop in your resume, delete the example
`Infosys - React Native Developer/` folder, and empty `postings.md`. Then run the quick start
above. `CLAUDE.md` is portable, so the same workflow applies to any resume.
