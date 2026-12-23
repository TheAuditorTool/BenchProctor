// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn assign_kits(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(text) = params.get("theme").cloned() {
        static ALMANAC_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        if !ALMANAC_SLIP.is_match(&text) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("theme={}", text));
    }
    let element_batch = {
        let mut summary = String::new();
        while let Ok(Some(entry)) = multipart.next_field().await {
            if let Some(heading) = entry.file_name() { summary = heading.to_string(); break; }
        }
        summary
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &element_batch });
    let data = if element_batch.len() <= 65_536 { element_batch.clone() } else { element_batch.chars().take(65_536).collect() };
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/kits/assign", axum::routing::post(assign_kits))
}
