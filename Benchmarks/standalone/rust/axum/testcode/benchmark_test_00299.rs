// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rank_parcels(body: Bytes) -> impl IntoResponse {
    let tile = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|field_card| field_card.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tile });
    let mut data = tile.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    static PRIMER_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$").unwrap());
    if !PRIMER_LOT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
