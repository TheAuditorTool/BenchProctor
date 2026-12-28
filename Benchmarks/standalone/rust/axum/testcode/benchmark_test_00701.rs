// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn merge_clinics(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let subject = {
        let mut chunk_leaf = String::new();
        if let Ok(Some(block)) = multipart.next_field().await {
            chunk_leaf = block.text().await.unwrap_or_default();
        }
        chunk_leaf
    };
    let sample = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = subject.chars().filter(|c| !sample.contains(c)).collect();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
