"""Generate a one-page Korean evaluator report using ReportLab."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

ROOT = Path(__file__).resolve().parents[1]
pdfmetrics.registerFont(TTFont('Malgun', 'C:/Windows/Fonts/malgun.ttf'))
pdfmetrics.registerFont(TTFont('MalgunBold', 'C:/Windows/Fonts/malgunbd.ttf'))
doc = SimpleDocTemplate(str(ROOT / 'docs' / 'evaluation-report.pdf'), pagesize=A4,
                        leftMargin=43, rightMargin=43, topMargin=32, bottomMargin=30)
title = ParagraphStyle('title', fontName='MalgunBold', fontSize=18, leading=24, textColor=colors.HexColor('#176f4b'), spaceAfter=7)
subtitle = ParagraphStyle('subtitle', fontName='Malgun', fontSize=8.8, leading=14, textColor=colors.HexColor('#53695b'), spaceAfter=8)
heading = ParagraphStyle('heading', fontName='MalgunBold', fontSize=10, leading=15, textColor=colors.HexColor('#176f4b'), spaceBefore=7, spaceAfter=2)
body = ParagraphStyle('body', fontName='Malgun', fontSize=8.8, leading=14, alignment=TA_LEFT, wordWrap='CJK', spaceAfter=2)
story = [Paragraph('세금길라잡이 포트폴리오 평가보고서', title),
         Paragraph('미션: 나를 소개하는 웹페이지 처음부터 만들기 | 2026-12-15', subtitle)]
sections = [
 ('과제 목표와 결과물', '국세 학습과 개발 경험을 소개하는 반응형 웹페이지를 순수 HTML·CSS·JavaScript로 만들었습니다. 사용자 이벤트 → 상태 변경 → 화면 갱신과 GitHub API 비동기 처리를 익히는 프로젝트입니다.'),
 ('필수 기능과 구조', 'Hero·About·Skills·Projects·Contact·Footer를 시맨틱 태그로 구성했습니다. Flexbox 내비게이션, Grid 카드, 768/1024px 반응형, 이미지 설명과 폼 라벨을 적용했습니다. 파일은 index.html, css/, js/, images/로 나누었습니다.'),
 ('동작 방식', '햄버거 메뉴, 부드러운 이동, 60px 내비게이션 배경, 300px 맨 위 버튼, Intersection Observer(0.2), 다크모드 저장, 문의 폼 검증을 구현했습니다. GitHub API는 로딩·성공·빈 결과·오류와 재시도 화면을 제공합니다.'),
 ('보너스와 검증 결과', '언어별 프로젝트 필터, 타이핑 효과, 시스템 다크모드 감지를 추가했습니다. 브라우저에서 HTML 필터와 타이핑 표시를 확인했고, 자동 테스트로 API 상태·403 오류·재시도·필터 빈 결과를 검증했습니다. 데스크톱·모바일·다크모드 캡처는 README에서 확인할 수 있습니다.'),
 ('미완료 및 주의 사항', '실제 이메일 전송은 수신 주소와 Formspree/EmailJS 계정 정보가 필요해 미연결입니다. 폼은 입력 검증만 하며 내용을 전송하거나 저장하지 않습니다. 시스템 테마 자동 전환, 최신 Chrome·VS Code Live Server는 별도 확인이 필요합니다.'),
 ('평가자가 확인할 주소', 'GitHub: https://github.com/manbok2028/AISW1-1<br/>웹사이트: https://manbok2028.github.io/AISW1-1/<br/>자동 테스트: node tests/test-project-states.cjs'),
]
for name, text in sections:
    story.append(Paragraph(name, heading))
    story.append(Paragraph(text, body))
doc.build(story)
print(ROOT / 'docs' / 'evaluation-report.pdf')
