// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_rewards(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let block = {
        let mut note_piece = String::new();
        if let Ok(Some(part)) = multipart.next_field().await {
            note_piece = part.text().await.unwrap_or_default();
        }
        note_piece
    };
    let column = matches!(block.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", column)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
