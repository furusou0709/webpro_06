# 野球チームの打者成績確認システム

```mermaid
flowchart TD
    A["選手一覧 /players"]
    B["選手詳細 /players/:number"]
    C["登録画面 /players/create"]
    D["登録処理 POST /players"]
    E["編集画面 /players/edit/:number"]
    F["更新処理 POST /players/update/:number"]
    G["削除処理 /players/delete/:number"]

    A -->|選手名をクリック| B
    A -->|追加| C
    C -->|登録| D
    D --> A
    B -->|編集| E
    E -->|更新| F
    F --> A
    B -->|削除| G
    G --> A
    B -->|一覧に戻る| A
```