// Vietnamese for everything outside the main story: speaker names and the "Thông tin" (archive) entries.
// Edit the text below, then run (from D:\novel-7swords):  node _source/vi-extras.mjs
import fs from 'node:fs';

// ---------- speaker names (name plates). Chinese -> Vietnamese
export const NAMES = {
  '赤鸢': 'Xích Diên', '罗刹人': 'La Sát', '李素裳': 'Lý Tố Thường', '林朝雨': 'Lâm Triều Vũ',
  '苏湄': 'Tô My', '江婉兮': 'Giang Uyển Hề', '江婉如': 'Giang Uyển Như', '凌霜': 'Lăng Sương',
  '马非马': 'Mã Phi Mã', '秦素衣': 'Tần Tố Y', '李绅': 'Lý Thân', '马彦卿': 'Mã Ngạn Khanh',
  '枕玉': 'Chẩm Ngọc', '柳君衍': 'Liễu Quân Diễn', '阎世罗': 'Diêm Thế La', '老鹰': 'Lão Ưng',
  '卡莲': 'Kallen', '男子': 'Nam tử', '老鹰-特': 'Lão Ưng', '李素裳-特': 'Lý Tố Thường', '物件': 'Vật phẩm',
};
const NAME_FONT = "Be Vietnam Pro, Microsoft YaHei, Arial, sans-serif"; // clean sans for readable dialogue

// ---------- archive entries, by id
const MA_COMMON = [
  'Đệ tử thứ sáu của Thái Hư, phó chưởng môn Tân Thái Hư kiếm phái.',
  'Tên thật là Mã Ngạn Khanh, năm tuổi bái nhập môn hạ Xích Diên. Tuy xếp thứ sáu, nhưng lại nhỏ tuổi nhất trong Thất Kiếm, kém ngũ sư tỷ và thất sư muội tròn ba tuổi.',
  'Mang một nửa dòng máu La Sát, thuở nhỏ dung mạo cực kỳ xinh đẹp, đáng yêu như búp bê Tây. Thiên phú võ học cực cao, chỉ xét tạo nghệ ngoại công thậm chí còn nhỉnh hơn ngũ sư tỷ một bậc. Bị giới hạn bởi giới tính, tạo nghệ Thái Hư kiếm tâm tuy không bằng các sư tỷ, nhưng dù sao cũng đã đạt đến đỉnh cao mà nam giới có thể luyện thành.',
  'Vì nhập môn khi tuổi còn quá nhỏ, Xích Diên giao cậu cho Lâm Triều Vũ và Tô My chăm sóc; Tô My tính tình hoạt bát, thường xuyên vắng mặt, trách nhiệm chăm sóc cậu thiếu niên thường rơi vào đại sư tỷ. Thế nhưng càng ít gặp nhị sư tỷ, Mã Ngạn Khanh lại càng quấn lấy nàng không rời.',
  'Thấm thoắt chín năm trôi qua, Mã Ngạn Khanh đã trưởng thành; sau khi Xích Diên vũ hóa phi thăng, Mã Ngạn Khanh trước theo Tô My đến Nam Cương, sau lại lên phía bắc tới Thiên Khung Phong, giúp Lâm Triều Vũ tái lập Thái Hư kiếm phái. Hai người thành thân hai năm sau đó.',
  '{WEDDING}',
  'Từ đó về sau, hành vi của Mã Phi Mã ngày càng ngông cuồng. Hắn từng một mình tiến sâu vào Bắc Hoang, dựa vào đôi chân trần chạy song song cùng đàn ngựa, giành được danh hiệu “Bách Lý Trục Câu”. Mỗi năm hắn chỉ ở Thiên Khung Phong vài tháng, thời gian còn lại ngao du giang hồ, khi thì hành hiệp trượng nghĩa, khi thì gây chuyện thị phi, nhiều lần lâm vào hiểm cảnh, thoát chết trong gang tấc. Mã Phi Mã chẳng để tâm, ai cũng biết phó chưởng môn Thái Hư kiếm phái sống tùy hứng, phóng khoáng tự tại.',
  'Mã Phi Mã đã giản hóa và cải tiến Thái Hư kiếm khí, sáng tạo ra kỳ công võ lâm 《Thái Hư Chân Quyết》. Hơn mười năm qua, lớp trẻ của Thái Hư kiếm phái cao thủ xuất hiện lớp lớp, đủ thấy uy lực phi phàm của Thái Hư Chân Quyết.',
  '▣ Võ học ▣ : 『Thái Hư Chân Quyết』\nMã Phi Mã theo yêu cầu của Lâm Triều Vũ, giản hóa Thái Hư kiếm hình mà thành, trong đó lại thêm vào lĩnh ngộ võ học của riêng Mã Phi Mã, xứng đáng là một môn kỳ công.\nThái Hư Chân Quyết gồm năm kình: Thái Dịch, Thái Sơ, Thái Thủy, Thái Tố, Thái Cực. Khi Thái Cực kình viên mãn, lại quay về Thái Dịch kình. Tuần hoàn qua lại như thế, huyền diệu vô cùng, sinh sinh bất tức.',
  '{WEAPON}',
].join('\n\n');

const LA_SAT_COFFIN = '▣ ？？ ▣ : 「Quan tài khổng lồ」\nHiện vẫn chưa biết trong quan tài chứa gì, chỉ biết La Sát cực kỳ coi trọng nó.';

export const ARCHIVE = {
  1: { name: 'Xích Diên', desc: `Cô gái bí ẩn hồi sinh trong một gian thạch thất, sở hữu năng lực hồi phục kỳ lạ.

Đầu bị trọng thương khiến nàng mất đi ký ức, tứ chi cũng bị thương nặng ở nhiều mức độ; dù trải qua thời gian hồi phục dài đằng đẵng, thương thế trên thân thể đã lành hẳn, nhưng ký ức vẫn là một mớ hỗn độn.

Cô gái nhớ mình mang tên “Xích Diên”. Nàng đến từ một quá khứ rất, rất xa xưa, gánh trên vai sứ mệnh giám hộ sự trưởng thành của nhân loại. Nay thời thế đổi thay, chiến hữu và đồng đội năm xưa đều đã khuất bóng, chỉ có dấu ấn sứ mệnh khắc trong linh hồn là ngày càng rõ nét.

Cô gái nhớ mình đã bị phản bội: trong những mảnh vụn ký ức, bảy người cùng bảy thanh kiếm đã hợp mưu giết chết nàng. Đó là một trận chiến cực kỳ ngắn ngủi, chỉ trong chớp mắt đã diễn ra những đợt công thủ kịch liệt đặt cược cả tính mạng. Năng lực hồi phục siêu phàm giúp nàng chiếm thượng phong, nhưng một luồng kiếm khí bỗng nhiên bay tới. Nó phá hủy tất cả, hủy diệt tất cả……

…………

Xích Diên tỉnh lại, quyết tâm tìm ra bảy người đó.` },

  2: { name: 'Lý Tố Thường', desc: `Kỳ tài võ học, năm tuổi đã nắm vững “Phi Yến Công” và “Ức Tâm Kiếm Pháp” gia truyền. Chỉ xét về tu vi tạo nghệ, trong đám người cùng lứa không ai sánh kịp.

Sinh ra ở Xuyên Trung, là con gái của Trang chủ Ức Kiếm sơn trang Lý Thân và đệ tử thứ bảy của Thái Hư – Tần Tố Y, được cha mẹ đặt kỳ vọng rất cao. “Tiểu Bán Tiên” từng nói tại tiệc trăm ngày của nàng: “Thiên sinh kiếm thai, ngày sau ắt lên đỉnh võ lâm”. Mười lăm năm sau đó, Tố Thường chưa từng để kiếm rời thân.

Năm tuổi lên Mạc Bắc, được mẫu thân tiến cử bái “Vô Thượng Tự Tại” Lăng Sương làm thầy, học tuyệt thế kiếm kỹ của Xích Diên chân nhân núi Thái Hư năm xưa.
Mười năm trôi qua, kiếm tâm của Tố Thường đã đột phá cảnh giới tầng thứ ba “Minh Kính”, nắm trọn hai mươi mốt thức kiếm hình, nhưng cũng như sư phụ, mãi vẫn không thể phá vỡ xiềng xích của kiếm ý.

▣ Võ học ▣ : 『Thái Hư Kiếm Tâm』
“Tâm” uẩn trong Thái Hư ngũ uẩn, gồm bốn tầng cảnh giới: Chỉ Thủy, Vô Trần, Minh Kính, Thái Hư.
Tâm uẩn vừa là công pháp nhập môn, vừa sâu xa phức tạp nhất. Luyện kiếm tâm phải bắt đầu từ thuở thiếu niên, tuổi càng nhỏ, tu luyện kiếm tâm càng làm ít được nhiều; dù kiếm tâm đại thành cũng phải tôi luyện suốt đời, hơi dao động là kiếm tâm vỡ nát.

▣ Võ học ▣ : 『Thái Hư Kiếm Hình』
“Hình” uẩn trong Thái Hư ngũ uẩn, gồm bốn hình Thủ, Hóa, Khải, Khai, tổng cộng hai mươi mốt thức.
“Từ điển sống” Vũ Kinh Luân than rằng: “Một môn võ bao quát tất cả”.

▣ Binh khí ▣ : 『Cổ kiếm • Hiên Viên』
Bảo kiếm Tần Tố Y tặng cho con gái, tương truyền là thần binh lưu truyền từ thời thượng cổ đến nay.
Kiếm dài hai thước một tấc, thân kiếm màu vàng kim, hai bên đều có lưỡi, trang trí hoa văn màu xám tối.
Chất liệu không rõ, chẳng phải tinh thiết cũng chẳng phải hàn cương, nhưng nhẹ như không, thổi lông đứt tóc, xét về độ sắc bén và cứng rắn thì hoàn toàn xứng với danh kiếm.
Tương truyền nó có thể cảm ứng kiếm ý của người dùng, biến đổi hình dạng, đạt được dị năng không thể tưởng tượng.` },

  3: { name: 'La Sát', desc: `Người phương Tây mang theo một cỗ quan tài khổng lồ, thân phận lẫn mục đích đều là bí ẩn.

Vì dung mạo quá giống người các nước cực Bắc, bị bang chủ Kim Sa bang “Lão Ưng” khinh miệt gọi là “La Sát”.

${LA_SAT_COFFIN}` },

  4: { name: 'Lâm Triều Vũ', desc: `Đại đệ tử của Thái Hư, nữ chưởng môn của Tân Thái Hư kiếm phái.

Năm 1446 Công nguyên, tàn tộc Cửu U tề tựu tại cổ mộ Binh Chủ, toan phục sinh tà thú thượng cổ Xi Vưu. Xích Diên chân nhân ngự kiếm bay tới phá tan âm mưu của tộc Cửu U, mang theo Lâm Triều Vũ – cô bé mất cha mẹ trong buổi tà tế này.

Khi ấy Xích Diên chưa có ý thu đồ, Lâm Triều Vũ bèn theo hầu bên cạnh Xích Diên với thân phận thị nữ. Xích Diên truyền cho nàng kiếm tâm quyết, thỉnh thoảng dạy võ công, chỉ cốt để Lâm Triều Vũ cường thân kiện thể, bớt nguy cơ tẩu hỏa nhập ma. Với điều đó, Lâm Triều Vũ chẳng chút oán thán, học hành cũng rất chăm chỉ.

Năm 1458 Công nguyên, cảm thấy tai họa xảy ra liên miên mà mình không thể phân thân, Xích Diên quyết định khai tông lập phái. Nàng mang thiếu nữ Tô My từ Ngõa Lạt về, thu làm đệ tử thứ hai. Lâm Triều Vũ cũng cùng bái sư Xích Diên, được bổ làm đại đệ tử.

Khi nhập môn, Lâm Triều Vũ mười tám tuổi.

Chín năm sau đó, Xích Diên chân nhân vân du tứ hải, thu nhận những thiếu niên thiếu nữ thiên phú dị bẩm. Lâm Triều Vũ khi thì đi cùng, khi thì ở lại núi Thái Hư chăm sóc các sư muội nhỏ tuổi. Tuy danh là sư tỷ, thực ra nàng nửa là mẹ, nửa là thầy. Từ nhị sư muội Tô My đến thất sư muội Tần Tố Y, sáu đứa trẻ đều do một tay Lâm Triều Vũ nuôi lớn.

Không ai theo Xích Diên lâu hơn Lâm Triều Vũ. Vì vậy, việc Xích Diên chân nhân đăng tiên lìa đời khiến Lâm Triều Vũ suy sụp vô cùng. Nàng không bao giờ quay lại núi Thái Hư – chốn thương tâm ấy nữa, mà dựa theo ký ức xây trên đỉnh Thiên Khung Phong một “Phất Vân Quán” giống hệt ngày xưa. Tại đó, nàng cùng lục sư đệ Mã Ngạn Khanh tuyên bố tái lập Thái Hư kiếm phái của Xích Diên chân nhân năm nào. Những người sùng bái tiên nhân kéo đến đông nghịt, Tân Thái Hư kiếm phái nhanh chóng lớn mạnh, sớm chen chân vào hàng Lục đại phái võ lâm.

Năm 1478 Công nguyên, Lâm Triều Vũ thành thân với Mã Ngạn Khanh. Đến nay hai người vẫn chưa có con.

▣ Binh khí ▣ : 『Khinh Trần Liễu』
Sau khi Lâm Triều Vũ lĩnh ngộ kiếm ý, kiếm Hiên Viên cảm ứng tâm ý của nàng mà hóa thành.
Kiếm dài hai thước bốn tấc, thân kiếm cứng không thể phá, lại mềm dẻo vô cùng. Lâm Triều Vũ giấu nó trong tay áo, mang sát bên người.
Thanh nhuyễn kiếm này có thể uốn cong đến góc độ không tưởng, là một thần binh lợi khí luôn khiến địch trở tay không kịp.` },

  5: { name: 'Tô My', desc: `Đệ tử thứ hai của Thái Hư, môn chủ Vô Song môn.

Tô My xuất thân Bắc Hoang, mang dòng máu ngoại tộc. Nàng thông minh sớm từ nhỏ, thiên tư dĩnh ngộ, ba tuổi bái nhập sư môn, chín tuổi tạo nghệ kiếm tâm đã vượt qua đại sư tỷ Lâm Triều Vũ. Khi Xích Diên chân nhân ra ngoài du ngoạn, chính nàng phụ trách truyền dạy võ công cho các sư đệ sư muội.

Tô My thích kết bạn, ưa nói cười, là người được lòng nhất trong môn phái. Lục sư đệ và thất sư muội coi nàng là người thân thiết nhất; tam, tứ sư muội xem nàng như người chị đáng tin cậy; ngũ sư muội tính tình lạnh nhạt, chỉ thỉnh thoảng trò chuyện với Tô My; Lâm Triều Vũ thân thiết với nàng như tay chân, mãi đến khoảng thời gian Xích Diên lìa đời mới trở mặt. Giang hồ từng đồn rằng nhất kiếm và nhị kiếm của Thái Hư ghen tuông tranh giành sư đệ Mã Ngạn Khanh, nhưng ai từng thấy phong thái tuyệt thế của “Vô Song tiên tử” đều thừa nhận: trên đời không có nam tử nào xứng đôi với Vô Song Tô My.

Năm 1476 Công nguyên, Tô My rời núi Thái Hư đã bị ngọn lửa phàm thiêu rụi, đến Nam Cương lập nên Vô Song môn. Qua hơn chục năm phát triển, Vô Song môn đã trở thành một thế lực quan trọng không thể xem thường trên giang hồ. Môn đồ của nó cực ít, nhưng phân bố khắp Thần Châu, trung thành thi hành mệnh lệnh của môn chủ Tô My.

Tục ngữ có câu: Thà đắc tội Diêm Vương sống, chớ dây vào nương/lang Vô Song. Võ công thượng thừa của Vô Song môn đương nhiên đáng sợ, nhưng kẻ thực sự nguy hiểm là người phụ nữ ẩn sâu sau màn Vô Song môn: Tô My diễm lệ tuyệt luân, mưu kế trăm đường.

▣ Võ học ▣ : 『Vô Song Cửu Chuyển』
Võ công do Tô My và Mã Ngạn Khanh cùng nghiên cứu sáng tạo, nội dung đã chẳng còn mấy liên quan đến Thái Hư kiếm khí.
Vô Song Cửu Chuyển lấy đan điền làm dược dẫn, kinh lạc làm dược đỉnh, dẫn chân khí du tẩu khắp toàn thân, cường hóa thân thể và tạng phủ. Nội công gồm chín tầng, gọi là “cửu chuyển”, mỗi lần đột phá một tầng như thoát thai hoán cốt, công lực tăng mạnh.
Cũng có lời đồn môn võ công này cực kỳ thâm sâu, người tu luyện phần lớn tẩu hỏa nhập ma, trong Vô Song môn đến nay chưa ai luyện tới cảnh giới lục chuyển.

▣ Binh khí ▣ : 『Vô Song』
Một cặp âm dương song kiếm, do kiếm Hiên Viên cảm ứng tâm ý Tô My sau khi nàng lĩnh ngộ kiếm ý mà hóa thành.` },

  8: { name: 'Lăng Sương', desc: `Đệ tử thứ năm của Thái Hư, sư phụ của Lý Tố Thường, hiện ẩn cư ở Mạc Bắc.

Năm 1461 Công nguyên, đại đệ tử Thái Hư Lâm Triều Vũ đánh bại “Võ Quán Tam Tuyệt” Diêm Thế La trên đỉnh Vọng Sơn, Thánh Hỏa giáo rộng lớn lập tức tan rã. Xích Diên chân nhân mang ba đứa trẻ rời Vọng Sơn: một cặp song sinh năm tuổi, và một bé gái mới hai tuổi, chính là Trình Lăng Sương.

Lăng Sương nhập môn năm hai tuổi, tu tập kiếm tâm rất sớm, mười ba tuổi đã đạt đến cảnh giới “Thái Hư” mà không đồng môn nào theo kịp, mười sáu tháng sau lại ngộ ra “Thần” uẩn, trở thành một trong hai vị Vô Thượng Kiếm Thần duy nhất trong nghìn năm, thiên tư này có thể nói là xưa nay chưa từng có. Nhưng con đường võ học của nàng không thuận buồm xuôi gió, cho đến khi đánh mất kiếm Hiên Viên của mình trong trận hỏa thiêu núi Thái Hư, nàng vẫn chưa thể lĩnh ngộ uẩn thứ ba của Thái Hư kiếm khí: “Kiếm Ý”.

Lăng Sương bản tính ngây thơ, suy nghĩ đơn thuần, chẳng màng đến sự ràng buộc của phép tắc thế tục. Thái Hư kiếm tâm viên mãn khiến nàng xuất kiếm vô địch, cũng khiến tính tình nàng nhạt nhẽo, tình cảm gần như tiêu tan. Dù về võ học hay tâm cảnh, Lăng Sương đều cực kỳ giống sư phụ Xích Diên chân nhân, người trong võ lâm thậm chí lén gọi nàng là “Tiểu Thượng Tiên”.

Sau khi núi Thái Hư bị thiêu, Lăng Sương mang kiếm xuất thế, chu du khắp Trung Nguyên. Trước sau trải qua mười bảy trận tỷ thí lớn nhỏ đều toàn thắng, mỗi trận chỉ xuất một kiếm. Võ lâm đều khâm phục thần kỹ của nàng. Vài tháng sau, Lăng Sương vào rừng trúc Tương Nam, từ đó bặt vô âm tín. Tương truyền nàng đã theo tiên sư, vũ hóa đăng tiên.

Năm 1486, Tần Tố Y dẫn con gái nhỏ Tố Thường đích thân đến đại mạc, tái ngộ ngũ sư tỷ đã ẩn cư nhiều năm. Lăng Sương được thuyết phục, nhận Lý Tố Thường làm đồ đệ, lập ở Mạc Bắc một tiểu môn phái chỉ có hai thầy trò, tên là: “Vô Thượng Tự Tại môn”.

▣ Võ học ▣ : 『Thái Hư Kiếm Ý』
Uẩn thứ ba của Thái Hư, lấy thần binh thượng cổ “kiếm Hiên Viên” làm chỗ dựa. Chú trọng nhân kiếm tương thông, vật ngã lưỡng vong.
Người đã lĩnh ngộ kiếm ý, kiếm Hiên Viên mang theo sẽ cảm ứng tâm ý, biến thành hình dạng binh khí phù hợp nhất với người đó, sở hữu dị năng không thể tưởng tượng.

▣ Võ học ▣ : 『Thái Hư Kiếm Thần』
Uẩn thứ năm của Thái Hư.
Cái gọi là thần, chính là cực điểm của biến hóa. Không kiếm cũng có kiếm, dựa vào thần hóa kiếm, kiếm khí tự thành, ấy là thông thần uẩn.

▣ Binh khí ▣ : 『Nhận Bất Phá』
Một chiếc vỏ kiếm bằng gỗ, thanh kiếm bên trong đã thất lạc.
Lăng Sương tiện tay nhặt lên đặt tên, dùng nó phá “Xích Tuyệt Ảnh” của Mã Phi Mã ở Mạc Bắc.` },

  9: { name: 'Mã Phi Mã', desc: MA_COMMON
    .replace('{WEDDING}', 'Ngày thành thân, nhân sĩ các giới võ lâm, kể cả Tô My, đều đến chúc mừng. Trong tiệc, Mã Ngạn Khanh tuyên bố bỏ tên cũ, từ đó tự xưng là Mã Phi Mã, rồi bất chấp sự ngăn cản của vợ, lần lượt mời rượu từng vị khách, say khướt đến tận chiều hôm sau.')
    .replace('{WEAPON}', '▣ Binh khí ▣ : 『？？？』\n') },

  21: { name: 'Mã Phi Mã', desc: MA_COMMON
    .replace('{WEDDING}', 'Ngày thành thân, nhân sĩ các giới võ lâm, kể cả Tô My, đều đến chúc mừng. Mã Ngạn Khanh bỗng nhiên tính nết đại biến, tại hôn lễ tuyên bố Mã Ngạn Khanh đã chết, từ đó bỏ tên cũ, tự xưng là Mã Phi Mã. Mã Phi Mã bất chấp sự ngăn cản của vợ, lần lượt mời rượu từng vị khách, say khướt đến tận chiều hôm sau.')
    .replace('{WEAPON}', '▣ Binh khí ▣ : 『Xích Tuyệt Ảnh』\nSau khi Mã Ngạn Khanh lĩnh ngộ kiếm ý, kiếm Hiên Viên cảm ứng tâm ý của hắn mà hóa thành, sở hữu dị năng điều khiển ánh sáng.\nKiếm dài năm thước chín tấc, thân kiếm đỏ rực sáng loáng, như vừa mới qua tôi lửa. Thanh kiếm này to lớn vô cùng nhưng nhẹ tựa lông hồng.') },

  10: { name: 'Tần Tố Y', desc: `Đệ tử thứ bảy của Thái Hư, nữ chủ nhân thực sự của Ức Kiếm sơn trang.

Năm tám tuổi bái nhập môn hạ Xích Diên chân nhân. Trước đó, cuộc đời Tần Tố Y hoàn toàn không có ký ức.
Nàng không nhớ mình là ai, cha mẹ là ai, đến từ đâu, chỉ biết khi tỉnh lại đã nằm trong vòng tay sư phụ.
Nhờ sự giúp đỡ của các sư tỷ, Tần Tố Y mất rất nhiều thời gian mới lấy lại được cuộc sống của một “con người”.

Cực kỳ thiếu cảm giác an toàn, luôn bám lấy sư phụ và các sư tỷ, khi biết kế hoạch giết thầy thì vô cùng hoảng sợ.
Buộc phải chọn một giữa sư phụ và các sư tỷ, và vĩnh viễn mất đi bên còn lại. Điều đó khiến Tần Tố Y nhỏ tuổi vô cùng đau khổ.

Sau khi Xích Diên phi thăng, Tần Tố Y mất tích rất lâu, ba năm sau mới xuất hiện ở Xuyên Trung, thành thân với “Xuyên công tử” Lý Thân của Ức Kiếm sơn trang. Hai năm sau sinh được một con gái, đặt tên Tố Thường.
Sau khi thân phận đệ tử thứ bảy của Xích Diên được công khai, Ức Kiếm sơn trang danh tiếng vang dội, khách đến thăm nườm nượp.

Từ khi về làm chủ Ức Kiếm sơn trang, Tần Tố Y chưa từng ra tay. Giang hồ đồn rằng nàng đã đắc chân truyền 『Thái Hư Kiếm Khí』, võ công sâu không lường được.` },

  11: { name: 'Lý Thân', desc: `Xuất thân danh môn Xuyên Trung, là trưởng tử đích xuất của đương chủ Lý gia Lý Chấn Mi. Thuở nhỏ mắt sáng răng trắng, thông minh lanh lợi, được cả nhà hết mực cưng chiều, vì vậy kiêu căng phóng túng.

Năm mười ba tuổi, Lý Thân vì một vụ bê bối khiến cha là Lý Chấn Mi nổi trận lôi đình, tuyên bố trước mặt mọi người cắt đứt quan hệ, sau nhờ người nhà hết lời khuyên giải mới làm lành. Sau chuyện này, Lý Chấn Mi gửi trưởng tử đến chỗ bạn thân ở Trấn Võ quán vùng Nghiễn Lĩnh, lệnh cho hắn tập võ tu đạo. Trong năm năm sau đó, Lý Thân thu liễm tính tình, chuyên tâm võ công, tiến bộ thần tốc.

Năm mười tám tuổi, Lý Thân trở về Xuyên Trung, nhanh chóng nổi danh giang hồ. Hắn tướng mạo anh tuấn, phong thái tiêu sái, tiêu tiền hào phóng, giao du rộng rãi, là thiếu hiệp mà ai cũng muốn kết giao. Giang hồ xếp hắn cùng “Yến công tử” Triệu Quân, “Tương công tử” Hoa Tạ, gọi chung là “Tam công tử”.
Bạn bè vừa mang lại danh tiếng cho Lý Thân, vừa gây cho hắn phiền phức: một người bạn thân hắn cho ở nhờ trong phủ bị tố cáo cưỡng hiếp phụ nữ, buôn bán người, vụ án lớn này suýt nữa liên lụy Lý gia. Lý Chấn Mi quất trưởng tử mười roi, lại đuổi hắn ra khỏi nhà lần nữa, cấm bước chân vào cổng Lý gia. Lão đương chủ không muốn vạch áo cho người xem lưng, nên trên giang hồ ít ai biết chuyện này.

Lý Thân dọn khỏi Lý trạch, hành xử có phần thu liễm, hình tượng thiếu niên hào hiệp dần in sâu vào lòng người, chuyện tình cảm của “Tam công tử” trở thành đề tài bàn tán sôi nổi chốn phố phường, nào ngờ Lý Thân đột nhiên tuyên bố thành thân với một cô gái bí ẩn, lại đổi tên chỗ ở thành Ức Kiếm sơn trang, rút lui khỏi giang hồ, khiến võ lâm xôn xao. Hai năm sau, con gái Lý Thân chào đời, chính là Lý Tố Thường.

Tại tiệc mừng trăm ngày của bé Tố Thường, Lý Chấn Mi đích thân đến thăm con dâu và cháu gái, cha con xóa bỏ hiềm khích. Lý Thân cũng nhân cơ hội này công khai thân phận của vợ: nàng chính là đệ tử thứ bảy của Xích Diên chân nhân, “Nhiễm Hương Kiếm” Tần Tố Y. Bách tính Thần Châu kính ngưỡng tiên nhân, đối với đệ tử của người cũng hết mực tôn sùng, Ức Kiếm sơn trang vì thế danh tiếng vang dội.

Dưới sự chỉ điểm của hiền thê, võ công của Lý Thân tiến bộ một ngày ngàn dặm. Danh xưng “Tam công tử” đã thành dĩ vãng, Lý Thân nay đã là Trang chủ Ức Kiếm sơn trang đức cao vọng trọng, nhã hiệu “Ức Kiếm Thanh Tâm”.

▣ Võ học ▣ : 『Phi Yến Công』, 『Thùy Yến Thập Tam Thức』
Võ học gia truyền họ Lý, thời trẻ Lý Thân dựa vào đó hành tẩu giang hồ.
Phi Yến Công nhằm mô phỏng tư thế của chim bay, tối ưu kỹ xảo phát kình của cơ bắp và khớp xương, là một môn khinh công độc đáo.
Thùy Yến Thập Tam Thức vốn là kiếm pháp, Lý Thân dùng ngọc tiêu làm binh khí nên đã sửa đổi nó, uy lực tuy giảm đi nhiều nhưng tư thế lại khá tao nhã.

▣ Võ học ▣ : 『Ức Tâm Kiếm Pháp』
Kiếm thức hoàn toàn mới do vợ là Tần Tố Y dung hợp Thái Hư kiếm hình với Thùy Yến Thập Tam Kiếm gia truyền họ Lý mà thành.
Mục đích là loại bỏ ảnh hưởng của kiếm tâm đối với Thái Hư kiếm hình, tạo ra tuyệt thế kiếm kỹ mà Lý Thân – người không thể tu luyện kiếm tâm – cũng có thể nắm vững, nhưng có vẻ đã thất bại.
Dù vậy, Ức Tâm Kiếm Pháp dung hợp một phần Thái Hư kiếm hình vẫn là võ công cao minh hạng nhất.

▣ Binh khí ▣ : 『Ô Hành』
Kiếm dài ba thước ba tấc, nặng sáu cân bảy lạng, chủ cũ là Kiếm Thánh đời thứ hai mươi hai của Mặc Sơn – Sở Thu Sảo.
Sở Thu Sảo tên thật là Phùng Sảo, thời trẻ cầm kiếm “Ô Hành” du lịch giang hồ, danh tiếng lừng lẫy. Sau khi được truyền thừa Mặc Kiếm, kế nhiệm Kiếm Thánh, ông tặng “Ô Hành” cho một người bạn đồng môn. Mấy chục năm sau đó, truyền thuyết 『Ô Hành kiếm xuất, Mặc Sơn kiếm tùy』 chưa từng dứt, cho đến khi một đệ tử thất bại trong một trận quyết đấu. Kiếm Ô Hành rơi vào tay Lạc gia, được cất vào Dung Binh Quật của họ Lạc, từ đó biệt tăm.
Sau khi Lạc gia gặp nạn, kho báu thần binh trong Dung Binh Quật lưu lạc khắp võ lâm. Lý Thân bỏ giá cao mua được Ô Hành, mang theo bên mình làm bội kiếm.` },

  12: { name: 'Ảo ảnh', desc: `Chấn thương não khiến cảm giác của Xích Diên rối loạn: ký ức năm xưa thoắt cái biến thành những ảo ảnh sống động như thật, trộn lẫn vào hiện thực. Nàng có thể nhìn thấy những bóng người quen thuộc hoặc xa lạ, cũng có thể nghe thấy những lời thì thầm khe khẽ vọng về từ quá khứ.

Khi thương thế chuyển biến tốt, các ảo ảnh cũng dần biến mất, chỉ còn lại cái đau đớn nhất, dai dẳng nhất — đại đệ tử của nàng, Lâm Triều Vũ.

Cứ như vậy, “Lâm Triều Vũ” lặng lẽ theo bên cạnh Xích Diên, cùng nàng bước lên hành trình tìm kiếm chân tướng và bảy thanh kiếm Hiên Viên.

Y như ngày trước.` },

  13: { name: '“Lão Ưng”', desc: `Từng là võ tướng của Đại Minh, lập chiến công hiển hách trong các cuộc giao chiến với các nước La Sát, làm quan đến Chỉ huy Thiêm sự hàm chính tứ phẩm. Về sau vì bị cuốn vào cuộc tranh đấu bè phái quanh Thái tử mà mắc tội, bị lưu đày.

Nhờ thuộc hạ cũ giúp đỡ, trốn chạy đến Mạc Bắc, ngay ngày gia nhập băng cướp “Kim Sa bang” đã đoạt ngôi bang chủ, dùng thủ đoạn sấm sét nhổ tận gốc vây cánh của bang chủ cũ, xác lập địa vị thủ lĩnh vững chắc.

Đưa trận pháp và lối huấn luyện bán chính quy kiểu quân đội vào Kim Sa bang, rèn giũa nó thành một đội vũ trang tư nhân có kỷ luật cao, năng lực tác chiến tập thể mạnh, liên tiếp gây ra nhiều vụ đại án ở vùng Mạc Bắc.

▣ Võ học ▣ : 『Hổ Hống Chấn Cửu Tiêu』
Nổi tiếng cương mãnh, nội ngoại công pháp đều có chỗ phi phàm, là tuyệt học trấn môn của Hổ Tranh phái vùng Hà Đông.
“Lão Ưng” khi tòng quân gặp kỳ ngộ, có được bản chép bí kíp này rồi chăm chỉ tu luyện, nay đã đại thành.` },

  18: { name: 'Tiên nhân', desc: `Còn gọi là “Xích Diên chân nhân”, trường sinh bất lão, dung nhan tiên tử mãi không phai. Bách tính coi người là thần hộ mệnh của Thần Châu; còn trên giang hồ, người là đệ nhất võ lâm được công nhận suốt nghìn trăm năm.

Lai lịch của tiên nhân có nhiều thuyết khác nhau, thần thoại truyền thuyết về người càng nhiều không kể xiết. Sử chép “Tóc đỏ mắt đỏ, cưỡi lửa ngự phượng, thoắt cái cuốn gió, bay vút trời mây”; trong truyện dân gian, người lại thường được miêu tả là cô gái xinh đẹp tóc xám mắt xanh, hóa thành phàm nhân đi lại nhân gian. Đến nay, người ta đã không còn phân biệt được chuyện nào là lịch sử có thật, chuyện nào là lời đồn đầu đường xó chợ. Còn bản thân Xích Diên thì im lặng không nói, thờ ơ với tất cả.

Tiên nhân Xích Diên hành sự tùy tâm sở dục, không theo lẽ thường. Người thường vân du tứ hải, trảm yêu trừ ma, có khi làm ngơ trước biến động của Thần Châu, có khi lại tích cực nhúng tay vào. Ngoài bảy đồ đệ thân thiết nhất, chẳng ai hiểu Xích Diên nhìn nhận phép tắc và giới hạn của sự vật ra sao.

Tiên nhân tính tình lạnh nhạt, bên cạnh thỉnh thoảng có người đi theo, nhưng những năm tháng một mình thì nhiều hơn. Năm 1458 Công nguyên, Xích Diên bỗng khai tông lập phái trên núi Thái Hư, thu cô nhi Lâm Triều Vũ – người hầu cận nhiều năm – làm đại đệ tử, Tô My làm nhị đệ tử, sau đó còn đi khắp Thần Châu, chọn những thiếu niên thiếu nữ tư chất hơn người làm đồ đệ. Đến năm 1467, dưới trướng tiên nhân có tổng cộng bảy đồ đệ, giang hồ gọi là “Thái Hư Thất Kiếm”.

Năm 1475, tiên nhân một mình đến thảo nguyên Khâm Sát, chặn đứng đại quân Thiên Mệnh xâm lược Đại Minh. Người một mình đánh bại đội quân Valkyrie càn quét Âu Á, chặn Thiên Mệnh ngoài biên giới đế quốc.

Có lẽ công nghiệp của tiên nhân nơi trần thế đã thành, không thể ở lâu thêm: năm sau trận Khâm Sát, một ngọn lửa phàm thiêu núi Thái Hư thành đất cháy, nhiều bách tính quả quyết rằng đêm đó từng thấy một đạo kim quang vút lên trời, sáng rực trăm dặm. Ngày ấy Xích Diên không rõ tung tích, bảy đồ đệ mỗi người một ngả, đều ngậm miệng không nói về tung tích của sư phụ. Dân gian cho rằng tiên nhân Xích Diên đã cưỡi mây phi thăng, trở về tiên ban.

Sau khi tiên nhân lìa đời, đại đệ tử Lâm Triều Vũ tái lập “Thái Hư kiếm phái” trên Thiên Khung Phong, nay Tân Thái Hư kiếm phái đã đứng vào hàng Lục đại phái giang hồ.

▣ Võ học ▣ : 『Thái Hư Kiếm Khí』
Tuyệt học của Xích Diên chân nhân núi Thái Hư, gồm năm uẩn Tâm, Hình, Ý, Hồn, Thần, là một môn công phu được tinh luyện cao độ, chuyên hóa cho “chân khí”.
Tên gốc của môn võ học này trúc trắc khó đọc, cực kỳ kỳ quái. Xích Diên nhờ sự giúp đỡ của cố nhân, dùng văn hóa truyền thống Thần Châu chỉnh lý và viết lại, khiến nó phù hợp hơn với bối cảnh bản địa.
` },

  19: { name: 'La Sát', desc: `Người phương Tây mang theo một cỗ quan tài khổng lồ, đến Thần Châu tìm tiên, có thể thi triển pháp thuật thần kỳ.

Trên đường đến Trung Nguyên bị Kim Sa bang cướp bóc, không hề chống cự mà trở thành tù binh; sau khi gặp Lý Tố Thường, cùng nàng trốn khỏi hắc lao.
Dùng pháp khí trong nháy mắt đoạt đi nội lực của bang chủ Kim Sa bang “Lão Ưng”, khiến hắn thảm bại dưới tay Lý Tố Thường.

${LA_SAT_COFFIN.replace('『', '「').replace('』', '」')}

▣ Pháp khí ▣ : 「Lời thề của Judas」
Vật trang sức hình chữ thập bằng vàng trong tay La Sát, có buộc dây xích.
Sở hữu sức mạnh kỳ diệu phong tỏa chân khí.

▣ Pháp khí ▣ : 「Hắc Uyên Bạch Hoa」
Món đồ kỳ quái La Sát dùng để chữa thương cho Tố Thường.
Theo lời hắn: “Chỉ cần chưa chết, vết thương nào cũng chữa được”.

▣ Pháp khí ▣ : 「Hư Không Vạn Tàng」
Pháp khí bí ẩn ẩn giấu trong đầu La Sát, đến cả Thiên Mệnh phái cũng không biết đến sự tồn tại của nó.
Có năng lực mô phỏng, hóa hình những sự vật đã “hiểu rõ”.` },

  20: { name: 'La Sát', desc: `Người phương Tây mang theo một cỗ quan tài khổng lồ, thân phận lẫn mục đích đều là bí ẩn, có thể thi triển tiên thuật/yêu pháp thần kỳ.

Trên đường đến Trung Nguyên bị Kim Sa bang cướp bóc, không hề chống cự mà trở thành tù binh; sau khi gặp Lý Tố Thường, cùng nàng trốn khỏi hắc lao.
Dùng pháp thuật trong nháy mắt đoạt đi nội lực của bang chủ Kim Sa bang “Lão Ưng”, khiến hắn thảm bại dưới tay Lý Tố Thường.

${LA_SAT_COFFIN.replace('『', '「').replace('』', '」')}

▣ ？？ ▣ : 「Thập tự vàng」
Vật trang sức hình chữ thập bằng vàng trong tay La Sát, có buộc dây xích.
Dường như có năng lực kỳ diệu phong tỏa chân khí.

▣ ？？ ▣ : 「Chiếc ô trắng dài」
Món đồ kỳ quái La Sát dùng để chữa thương cho Tố Thường.
Theo lời hắn: “Chỉ cần chưa chết, vết thương nào cũng chữa được”.` },

  17: { name: 'Kallen', desc: `Cô gái phương Tây xuất hiện trong giấc mơ của La Sát khi hắn hôn mê.

Tên thật là Kallen Kaslana, thành viên đội Valkyrie thuộc tổ chức tôn giáo châu Âu “Thiên Mệnh”.

Qua đời năm 1477 Công nguyên vì bảo vệ dân thường.` },
};

// ---------- apply
if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1].endsWith('vi-extras.mjs')) {
  const root = new URL('../site/', import.meta.url);
  const src = new URL('./', import.meta.url);

  // edits made in Excel (written by tools/excel.mjs import) take priority over the text above
  const over = (f) => { const u = new URL(f, src); return fs.existsSync(u) ? JSON.parse(fs.readFileSync(u, 'utf8')) : null; };
  const ovNames = over('vi-names.json'); if (ovNames) Object.assign(NAMES, ovNames);
  const ovArch = over('vi-archive.json'); if (ovArch) for (const [id, v] of Object.entries(ovArch)) ARCHIVE[id] = { ...ARCHIVE[id], ...v };

  // archive
  const idxFile = new URL('data/index.json', root);
  const index = JSON.parse(fs.readFileSync(idxFile, 'utf8'));
  const missing = [];
  for (const a of index.data.achievements) {
    const t = ARCHIVE[a.id];
    if (t) { a.name = t.name; a.desc = t.desc; } else missing.push(a.id + ' ' + a.name);
  }
  fs.writeFileSync(idxFile, JSON.stringify(index));

  // speaker names: always start from the untouched copy
  const resRel = 'res/act-webstatic/upload-static-galgame/novel/bd31daf10cb8625b64b2d6d1d73f74b9/resources.xml';
  const orig = new URL('resources.orig.xml', src);
  if (!fs.existsSync(orig)) fs.copyFileSync(new URL(resRel, root), orig);
  let xml = fs.readFileSync(orig, 'utf8');
  xml = xml.replace(/<c ([^>]*)>/g, (tag) => tag
    .replace(/ name="([^"]*)"/, (m, n) => {
      if (/[\u4e00-\u9fff]/.test(n) && !NAMES[n]) missing.push('name ' + n);
      return ` name="${NAMES[n] || n}"`;
    })
    .replace(/ font="楷体"/, ` font="${NAME_FONT}"`));
  // drop sprites whose file was removed (unused by any chapter; kept in D:\novel-7swords-originals\unused-sprites)
  let pruned = 0;
  xml = xml.replace(/[ \t]*<chara\s[^>]*?(?:\/>|>\s*<\/chara>)\r?\n?/g, (tag) => {
    const s = (tag.match(/\ssrc="([^"]*)"/) || [])[1];
    if (s && !fs.existsSync(new URL(s, root))) { pruned++; return ''; }
    return tag;
  });
  fs.writeFileSync(new URL(resRel, root), xml);
  console.log('sprites listed:', (xml.match(/<chara\s/g) || []).length, '| removed from list:', pruned);

  console.log(missing.length ? 'NOT TRANSLATED: ' + missing.join(', ') : 'archive + names translated');
}
