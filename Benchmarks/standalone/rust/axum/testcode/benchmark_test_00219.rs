// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_menus(headers: HeaderMap) -> impl IntoResponse {
    let paragraph = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match paragraph.chars().next() { Some(_) => paragraph.clone(), None => "default".to_string() };
    static SCHEME_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct VolumePart<'a> { #[validate(regex(path = *SCHEME_RECORD))] value: &'a str }
    if validator::Validate::validate(&VolumePart { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/menus/close", axum::routing::post(close_menus))
}
