// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_contacts(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let strip = {
        let mut panel_block = String::new();
        if let Ok(Some(note)) = multipart.next_field().await {
            panel_block = note.text().await.unwrap_or_default();
        }
        panel_block
    };
    tokio::task_local! { static EDITION_SHEET: String; }
    let data = EDITION_SHEET.scope(strip.clone(), async { EDITION_SHEET.with(|value| value.clone()) }).await;
    let passage_batch = data.parse::<f64>().unwrap_or(0.0).to_string();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", passage_batch)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
