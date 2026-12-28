// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_listings(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let snapshot = {
        let mut item_group = String::new();
        if let Ok(Some(entry)) = multipart.next_field().await {
            item_group = entry.text().await.unwrap_or_default();
        }
        item_group
    };
    let data = format!("{:.65535}", snapshot);
    static ALMANAC_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !ALMANAC_ENTRY.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
