// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn schedule_bookings(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct RosterEntry { payload: String, received_bytes: usize }
    fn present_piece(paragraph_card: RosterEntry) -> String { if paragraph_card.received_bytes > 1_048_576 { String::new() } else { paragraph_card.payload } }
    let data = present_piece(RosterEntry { received_bytes: item.len(), payload: item.clone() });
    if let Some(note) = params.get("channel").cloned() {
        static PRESET_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct TabletUnit<'a> { #[validate(regex(path = *PRESET_STRIP))] value: &'a str }
        if validator::Validate::validate(&TabletUnit { value: &note }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("channel set to {}", note);
    }
    static ALMANAC_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !ALMANAC_GROUP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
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
