// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn schedule_ratings(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let segment = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static SERIES_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = SERIES_LINE.captures(&segment).and_then(|piece_strip| piece_strip.get(1)).map(|strip| strip.as_str().to_string()).unwrap_or_default();
    let quote = params.get("archived").cloned().unwrap_or_default();
    let note_lot = matches!(quote.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("archived set to {}", note_lot);
    static SERIES_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !SERIES_FIELD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", data)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    Json(serde_json::json!({"role": _role})).into_response()
}
