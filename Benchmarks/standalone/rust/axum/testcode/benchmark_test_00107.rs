// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn track_vendors(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(quote) = params.get("order").cloned() {
        static THEME_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !THEME_BLOCK.is_match(&quote) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("order set to {}", quote);
    }
    let phrase_extent = {
        let mut section = String::new();
        if let Ok(Some(topic)) = multipart.next_field().await {
            section = topic.text().await.unwrap_or_default();
        }
        section
    };
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", phrase_extent).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
