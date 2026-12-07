// 여기서는 문장 전체의 주어·동사 덩어리·목적어·추가 설명을 찾습니다.
export const chunkExercises = [
  { title: '짧은 문장', korean: '나는 책을 읽어요.', hint: '누가 / 무엇을 해요 / 무엇을?', chunks: [
    ['I', 'S', 'I는 읽는 사람인 주어예요.'], ['read', 'V', 'read는 행동을 나타내는 동사예요.'], ['books.', 'O', 'books는 읽는 대상인 목적어예요.']
  ] },
  { title: '명사구 주어 · 3인칭 단수', korean: '내 친구는 이 책을 좋아해요.', hint: 'My friend는 한 사람을 가리키는 한 덩어리예요.', chunks: [
    ['My friend', 'S', 'My friend 전체가 주어예요. friend가 단수이므로 likes를 써요.'], ['likes', 'V', 'likes는 3인칭 단수 주어에 맞춘 현재형이에요.'], ['this book.', 'O', 'this book 전체가 좋아하는 대상이에요.']
  ] },
  { title: '조동사 + 동사', korean: '그녀는 이 책들을 읽을 수 있어요.', hint: 'can과 뒤의 동사원형은 하나의 동사 덩어리로 묶어요.', chunks: [
    ['She', 'S', 'She는 주어예요.'], ['can read', 'V', 'can + read를 동사 덩어리로 묶어요. can 뒤에는 원형 read를 써요.'], ['these books.', 'O', 'these + 복수 명사 books가 목적어예요.']
  ] },
  { title: '부사 + 형용사 + 명사', korean: '내 여동생은 아주 재미있는 책을 샀어요.', hint: 'very는 interesting을, interesting은 book을 꾸며요. 중심 명사까지 함께 묶어요.', chunks: [
    ['My sister', 'S', 'My sister 전체가 주어예요.'], ['bought', 'V', 'bought는 buy의 과거형이에요.'], ['a very interesting book.', 'O', 'a very interesting book 전체가 산 대상인 목적어예요.']
  ] },
  { title: 'to부정사 목적어', korean: '그들은 영어를 배우고 싶어 해요.', hint: '무엇을 원하나요? to learn English 전체가 원하는 일이에요.', chunks: [
    ['They', 'S', 'They는 주어예요.'], ['want', 'V', '이 문장 전체의 중심 동사는 want예요.'], ['to learn English.', 'O', 'to learn English 전체가 want의 목적어 역할을 해요. English를 따로 큰 문장의 목적어로 떼지 않아요.']
  ] },
  { title: '동명사 목적어', korean: '나는 책 읽는 것을 즐겨요.', hint: '무엇을 즐기나요? 활동 전체를 하나로 묶어요.', chunks: [
    ['I', 'S', 'I는 주어예요.'], ['enjoy', 'V', 'enjoy는 즐긴다는 뜻의 중심 동사예요.'], ['reading books.', 'O', 'reading books는 즐기는 활동 전체로, enjoy의 목적어예요. books는 그 안에서 reading의 대상이에요.']
  ] },
  { title: 'that절 목적어', korean: '나는 그녀가 음악을 좋아한다는 것을 알아요.', hint: 'know의 내용인 that절은 안쪽에 주어·동사가 있어도 우선 통째로 묶어요.', chunks: [
    ['I', 'S', '문장 전체의 주어는 I예요.'], ['know', 'V', '문장 전체의 중심 동사는 know예요.'], ['that she likes music.', 'O', 'that she likes music 전체가 아는 내용인 목적어예요. 그 안에는 she / likes / music이라는 작은 구조가 있어요.']
  ] },
  { title: '동명사 주어', korean: '책 읽는 것은 나에게 도움이 돼요.', hint: '도움이 되는 것은 무엇인가요? Reading books라는 활동 전체예요.', chunks: [
    ['Reading books', 'S', 'Reading books 전체가 주어예요. 하나의 활동이므로 helps를 써요.'], ['helps', 'V', 'helps는 문장 전체의 중심 동사예요.'], ['me.', 'O', 'me는 도움을 받는 대상인 목적어예요.']
  ] },
  { title: '장소 전치사구 덧붙이기', korean: '나는 공원에서 책을 읽어요.', hint: 'a book은 읽는 대상, in the park는 읽는 장소예요.', chunks: [
    ['I', 'S', 'I는 주어예요.'], ['read', 'V', 'read는 중심 동사예요.'], ['a book', 'O', 'a book은 읽는 대상이에요.'], ['in the park.', 'A', 'in the park는 읽는 장소를 덧붙이는 전치사구예요. 목적어와 구분해요.']
  ] },
  { title: '비교급으로 꾸민 목적어', korean: '나는 더 좋은 의자가 필요해요.', hint: 'better는 chair를 꾸며요. 의자 전체를 가리키는 덩어리를 찾아보세요.', chunks: [
    ['I', 'S', 'I는 주어예요.'], ['need', 'V', 'need는 필요하다는 뜻의 동사예요.'], ['a better chair.', 'O', 'a better chair 전체가 필요한 대상이에요. better는 good의 비교급이에요.']
  ] },
  { title: '명사를 꾸미는 전치사구', korean: '책상 위의 그 책은 나를 놀라게 했어요.', hint: 'on the desk는 어디서 놀랐는지가 아니라 어떤 책인지 알려줘요.', chunks: [
    ['The book on the desk', 'S', 'on the desk는 book을 꾸미므로 주어 덩어리 안에 함께 넣어요.'], ['surprised', 'V', 'surprised는 놀라게 했다는 뜻의 과거형 동사예요.'], ['me.', 'O', 'me는 놀라게 된 대상인 목적어예요.']
  ] },
  { title: '복수 표현과 시간 덧붙이기', korean: '우리는 매일 저 책들을 읽어요.', hint: 'those books는 무엇을, every day는 언제를 말하나요?', chunks: [
    ['We', 'S', 'We는 주어예요.'], ['read', 'V', 'We에 맞춰 현재형 read를 써요.'], ['those books', 'O', 'those books는 읽는 대상이에요. those와 books 모두 복수에 맞춰요.'], ['every day.', 'A', 'every day는 시간을 덧붙이는 부사구예요. 전치사 없이도 추가 설명이 될 수 있어요.']
  ] },
  { title: '관계절이 붙은 긴 주어', level: '심화', korean: '서울에 사는 내 친구는 더 재미있는 책을 추천했어요.', hint: 'who lives in Seoul은 어떤 친구인지 알려줘요. 주어 안의 설명을 통째로 묶어요.', chunks: [
    ['My friend who lives in Seoul', 'S', 'who lives in Seoul은 friend를 꾸미는 관계절이에요. 주어 덩어리 전체는 My friend who lives in Seoul이에요.'], ['recommended', 'V', '문장 전체의 중심 동사는 recommended예요. 관계절 안의 lives와 구별해요.'], ['a more interesting book.', 'O', '추천한 대상 전체가 목적어예요. more interesting은 book을 꾸미는 비교급 표현이에요.']
  ] },
  { title: 'to부정사 안에 관계절 넣기', level: '심화', korean: '나는 당신이 추천한 책을 읽고 싶어요.', hint: 'would like의 내용은 무엇인가요? to read부터 문장 끝까지가 원하는 일이에요.', chunks: [
    ['I', 'S', '문장 전체의 주어는 I예요.'], ['would like', 'V', '공손한 바람을 나타내는 would like를 동사 덩어리로 묶어요.'], ['to read the book that you recommended.', 'O', 'to부정사 덩어리 전체가 would like의 목적어 역할을 해요. 그 안의 that you recommended는 book을 꾸미는 관계절이에요.']
  ] },
  { title: '긴 동명사 주어', level: '심화', korean: '영어로 어려운 책을 읽는 데에는 많은 시간이 걸려요.', hint: '시간이 걸리는 활동 전체를 주어로 묶어요. time은 여기서 셀 수 없는 명사예요.', chunks: [
    ['Reading a difficult book in English', 'S', 'Reading부터 in English까지가 한 활동을 나타내는 주어예요. 안쪽의 a difficult book은 reading의 대상, in English는 읽는 언어를 설명해요.'], ['takes', 'V', '동명사로 나타낸 하나의 활동을 주어로 보아 단수 동사 takes를 써요.'], ['a lot of time.', 'O', 'a lot of time 전체가 takes의 목적어예요. 중심 명사는 time이고, a lot of는 양을 나타내요.']
  ] },
  { title: 'whether절과 현재완료', level: '심화', korean: '그녀는 학생들이 숙제를 끝냈는지 알아요.', hint: 'knows의 내용은 whether부터 끝까지예요. 절 안의 have finished는 안쪽 동사예요.', chunks: [
    ['She', 'S', '문장 전체의 주어는 She예요.'], ['knows', 'V', '3인칭 단수 주어 She에 맞춰 knows를 써요.'], ['whether the students have finished their homework.', 'O', 'whether절 전체가 아는 내용인 목적어예요. 안쪽은 the students / have finished / their homework 구조이며, have finished는 현재완료예요.']
  ] },
  { title: '앞에 붙은 시간절', level: '심화', korean: '시간이 있을 때 나는 예술에 관한 책을 읽어요.', hint: 'When절은 전체 문장의 시간을 덧붙여요. books about art는 어떤 책인지 묶어요.', chunks: [
    ['When I have time,', 'A', '언제 읽는지 알려주는 시간절 전체를 추가 설명으로 묶어요. 그 안에 I / have / time이라는 작은 구조가 있어요.'], ['I', 'S', '주절에서 읽는 사람인 I가 주어예요.'], ['read', 'V', '주절의 중심 동사는 read예요.'], ['books about art.', 'O', 'about art는 books의 주제를 설명해요. books about art 전체가 읽는 대상이에요.']
  ] },
  { title: '완료진행형과 두 전치사구', level: '심화', korean: '그들은 두 시간째 탁자 위의 그 책을 읽고 있어요.', hint: 'on the table은 어떤 책인지, for two hours는 얼마나 오래 읽었는지 알려줘요.', chunks: [
    ['They', 'S', 'They는 문장 전체의 주어예요.'], ['have been reading', 'V', '현재완료진행형 have been reading 전체를 동사 덩어리로 묶어요.'], ['the book on the table', 'O', 'on the table이 book을 꾸미므로 목적어 안에 함께 묶어요.'], ['for two hours.', 'A', 'for two hours는 읽는 활동이 이어진 기간을 덧붙이는 전치사구예요.']
  ] },
  { title: '과거분사로 꾸민 주어', level: '심화', korean: '내 친구가 쓴 그 편지는 나를 놀라게 했어요.', hint: 'written by my friend는 letter를 꾸며요. 문장 전체의 중심 동사는 무엇일까요?', chunks: [
    ['The letter written by my friend', 'S', 'written by my friend는 어떤 편지인지 알려주는 과거분사구예요. The letter와 함께 주어로 묶어요.'], ['surprised', 'V', 'surprised가 이 문장 전체의 과거형 동사예요. written은 여기서 독립된 서술 동사가 아니에요.'], ['me.', 'O', 'me는 놀라게 된 대상인 목적어예요.']
  ] },
  { title: '가정법과 수량 표현', level: '심화', korean: '시간이 더 있다면 나는 역사에 관한 책을 더 많이 읽을 텐데요.', hint: 'If절 전체는 조건이고, 주절은 I로 시작해요. more books는 더 많은 책이라는 뜻이에요.', chunks: [
    ['If I had more time,', 'A', '현재 현실과 다른 상황을 상상하는 조건절이에요. 주절에 조건을 덧붙이므로 여기서는 추가 설명으로 묶어요.'], ['I', 'S', '주절의 주어는 I예요.'], ['would read', 'V', '가정의 결과를 나타내는 would + 동사원형을 함께 묶어요.'], ['more books about history.', 'O', 'more는 books의 수량을, about history는 책의 주제를 설명해요. 전체가 would read의 목적어예요.']
  ] }
];
