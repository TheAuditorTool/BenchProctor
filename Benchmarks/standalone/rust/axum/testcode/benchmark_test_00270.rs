// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_inspections(headers: HeaderMap) -> impl IntoResponse {
    let passage = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let heading_slip = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = passage.chars().filter(|c| !heading_slip.contains(c)).collect();
    static AGENDA_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !AGENDA_LINE.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/inspections/settle", axum::routing::post(settle_inspections))
}
