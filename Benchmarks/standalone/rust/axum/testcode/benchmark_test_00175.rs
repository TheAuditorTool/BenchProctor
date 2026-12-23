// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_subscriptions(headers: HeaderMap) -> impl IntoResponse {
    let tile = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, part_group) = match tile.strip_prefix('\u{feff}') {
        Some(piece) => (piece.to_string(), true),
        None => (tile.clone(), false),
    };
    let data = if part_group { data.trim().to_string() } else { data };
    static AGENDA_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$").unwrap());
    if !AGENDA_CARD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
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

pub fn router() -> axum::Router {
    axum::Router::new().route("/subscriptions/archive", axum::routing::post(archive_subscriptions))
}
