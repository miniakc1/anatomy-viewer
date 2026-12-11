# 3D 인체 해부학 뷰어 (Z-Anatomy)

개인 학습용으로 만든 웹 3D 해부학 뷰어입니다. 비상업적 용도입니다.

- 레이어(피부·근육·골격·장기·혈관·신경)를 따로 투명하게 하거나 끌 수 있습니다.
- 근육 깊이 슬라이더로 얕은 근육부터 벗겨 볼 수 있습니다.
- 같은 곳을 다시 클릭하면 한 층 아래 구조가 선택됩니다. H로 숨기고 Z로 되돌립니다.
- 이름은 구용어(한자어) 우선, 신용어와 영어를 함께 보여 줍니다. 세 가지 모두 검색됩니다.
- 남성/여성 전환: 여성은 남성 생식기관을 숨기고 자궁·난소·난관을 보여 줍니다. 골반(넓은 골반·치골궁)과 얼굴은 남성 모델의 모든 층을 함께 변형한 근사치입니다.
- 더블클릭: 여러 부위로 나뉜 장기(대장, 간, 폐, 심장 등)를 하나로 선택합니다.
- 혈관 종류: 동맥만 또는 정맥만 볼 수 있습니다.
- 오프라인 앱: 한 번 온라인으로 열면 파일이 저장되어 인터넷 없이도 열립니다. 크롬·엣지에서 "앱으로 설치" 버튼(또는 주소창의 설치 아이콘)으로 설치할 수 있습니다.

## 출처와 라이선스

| 자료 | 출처 | 라이선스 |
|---|---|---|
| 3D 모델 | [Z-Anatomy](https://www.z-anatomy.com/), 원본 [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/) © The Database Center for Life Science | CC BY-SA 4.0 / CC BY-SA 2.1 JP |
| 여성 생식기관 | [NIH Human Reference Atlas](https://humanatlas.io/3d-reference-library) (Visible Human Female) | CC BY 4.0 |
| 여성 유방(유선엽·유관·쿠퍼인대 등) | [NIH Human Reference Atlas](https://3d.nih.gov/entries/3DPX-020977) (Visible Human Female) | CC BY 4.0 |
| 근육 부착부·뼈 표지점 | Z-Anatomy | CC BY-SA 4.0 |
| 질·외음부(근사 모형), 여성 골반·얼굴·체형(남성 모델의 뼈·근육·장기·피부를 함께 변형)·긴 머리, 장기 겹침 보정(위치·크기 소폭 조정), 피부분절(근사 지도) | 이 프로젝트에서 해부학 그림을 참고해 직접 만든 근사치 (정확한 해부 자료가 아님) | CC BY-SA 4.0 |
| 설명 | Wikipedia 첫 부분(도입부), Gemini·Codex로 한국어 번역 | CC BY-SA 3.0 |
| 응급 심장초음파(FoCUS) 요약 | ACEP·ASE 합의문(Labovitz 2010), ASE 권고(Spencer 2013), 5E 접근(Hall 2015)을 요약한 학습용 메모 (진료 지침 아님) | — |
| 한글 신용어 일부 | [Wikidata](https://www.wikidata.org/) | CC0 |

변경 사항: 웹용으로 메시 단순화·Draco 압축, 색상 재지정, 여성 장기는 골반 크기에 맞춰 크기·위치 조정.
한글 구용어·나머지 신용어·한글 설명은 자체 번역이며 의학용어집과 대조하지 않았습니다.

이 저장소의 모델·데이터는 원 라이선스에 따라 **CC BY-SA 4.0**으로 배포합니다.

## 로컬 실행

```
python -m http.server 8000
```

그다음 http://localhost:8000/ 을 엽니다.
