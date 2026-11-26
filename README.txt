在宅ケア自費サポート - PC版静的サイト

【開き方】ZIPをすべて展開し、index.htmlをブラウザーで開いてください。
VS Codeでは展開したフォルダーを「フォルダーを開く」で開いてください。
HTML/CSSのみ。JavaScriptやフレームワーク、ビルド作業は不要です。

【構成】
index.html：トップページ
detail-1.html〜detail-6.html：サービス詳細6ページ
faq-1.html / faq-2.html：FAQ詳細2ページ
css/style.css：全ページ共通のデザイン
assets/：提供画像素材（参照しやすいよう英数字の名前に変更）

【再現・実装上の方針】
PC幅1440px固定。元画像の2倍相当の書き出しを想定しています。
文字・見出し・ボタンはHTML、装飾とレイアウトはCSSで作成しました。
画像のトリミング・反転・グラデーションはCSSで調整しています。
Google FontsからNoto Sans JPを読み込み、明朝風見出しはNoto Serif JPを使用します。オフラインの場合は端末の日本語フォントにフォールバックします。
FAQ-1の末尾には元デザインと同じ重複質問を残しています。
FAQ-1内「整理シート」とトップの「オリジナルレポート」は原稿通りに残しています。公開前にご確認ください。
トップのナビゲーションに見られる誤記（良く割るご質問）は「よくあるご質問」に統一しています。
詳細は独立したHTMLにし、戻るリンクを追加しています。
無料相談ボタンはトップの連絡先または提供デザイン内の電話番号へ接続。電話番号は公開前にご確認ください。
FAQの残り4分類、子ども向けページ、プライバシーポリシー、利用規約、特商法表記は原稿・リンク先がないため未実装（表示のみ）。予約フォーム、LINEやZoomの接続、サーバー処理は含みません。
スマートフォン対応は今回の対象外です。

【素材ファイル対応】
logo.png = logo4.png
hero.png = 温かな家族ケアのひととき-下を長く生成.png
profile.png = プロフィール合成完成2026622-2.png
talk.png = 陽だまりの縁側で楽しむ将棋対局.png
eat.png = 温かな日差しの食事介助 сцენა.png
shopping.png = りんごを見つめる笑顔-横.png
garden.png = 笑顔で育む庭のひととき.png
travel.png = 夫婦で楽しむ静かな温泉庭園.png
family.png = 陽だまりのリビングで家族団らん.png
icon-talk.png = vocalization_icon_26662.png
icon-eat.png = restaurant_folk_knife_icon_3322.png
icon-walk.png = 歩く-背景透明.png
icon-pc.png = パソコン-背景透明.png
icon-home.png = 家-2-背景透明.png
icon-family.png = 家族-3人-背景透明.png
icon-calendar.png = カレンダー.png
icon-call.png = 受話器-線画-3本あり-背景透明.png
icon-phone.png = telephone電話.png
leaf-small.png = 葉34.png
ivy.png = 葉２.png
icon-care.png = 20586.png

【確認結果】
Chromiumで1440px幅の9ページを描画し、元PNGと目視比較しました。確認環境ではローカルファイルの直接遷移が制限されるため、同じHTML/CSSと素材をインライン化して描画しています。リンク先・画像・CSSの相対パスは別途ファイル検査済みです。フォントはNoto Sans CJK JP / Noto Serif CJK JPの代替表示で確認しました。外部フォント読込や電話アプリの起動は実機でご確認ください。
