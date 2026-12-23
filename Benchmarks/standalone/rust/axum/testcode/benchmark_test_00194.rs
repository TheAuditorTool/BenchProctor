// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_ratings(headers: HeaderMap) -> impl IntoResponse {
    let field = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match field.chars().next() { Some(_) => field.clone(), None => "default".to_string() };
    let extent_page = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", extent_page)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
