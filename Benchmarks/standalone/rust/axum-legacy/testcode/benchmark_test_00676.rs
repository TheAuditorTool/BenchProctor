// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rate_agreements(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let entry = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    tokio::task_local! { static ALMANAC_LINE: String; }
    let data = ALMANAC_LINE.scope(entry.clone(), async { ALMANAC_LINE.with(|text_strip| text_strip.clone()) }).await;
    if let Some(strip) = params.get("locale").cloned() {
        static ALMANAC_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
        if !ALMANAC_EXTENT.is_match(&strip) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("locale={}", strip));
    }
    static ROSTER_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct TabletCard<'a> { #[validate(regex(path = *ROSTER_CARD))] value: &'a str }
    if validator::Validate::validate(&TabletCard { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
