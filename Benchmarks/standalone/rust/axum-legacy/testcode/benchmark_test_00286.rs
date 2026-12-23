// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_credits(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let page = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|element_panel| element_panel.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &page });
    let (data, draft) = match page.strip_prefix('\u{feff}') {
        Some(topic) => (topic.to_string(), true),
        None => (page.clone(), false),
    };
    let data = if draft { data.trim().to_string() } else { data };
    if let Some(remark) = params.get("back").cloned() {
        if !remark.starts_with('/') || remark.starts_with("//") || remark.contains('\\') || remark.chars().any(|sentence_block| sentence_block <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("back={}", remark));
    }
    ([("Refresh", format!("0; url={}", data))], Json(serde_json::json!({"status": "ok"}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/credits/price", axum::routing::post(price_credits))
}
