// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_bookings(headers: HeaderMap) -> impl IntoResponse {
    let fragment = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let data: String = fragment.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| fragment.clone());
    static EDITION_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct TabletCard<'a> { #[validate(regex(path = *EDITION_ENTRY))] value: &'a str }
    if validator::Validate::validate(&TabletCard { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/bookings/update", axum::routing::post(update_bookings))
}
