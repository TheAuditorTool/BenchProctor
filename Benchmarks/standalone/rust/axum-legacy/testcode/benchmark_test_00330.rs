// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_wishlists(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let strip = {
        let mut page_field = String::new();
        if let Ok(Some(extent)) = multipart.next_field().await {
            page_field = extent.text().await.unwrap_or_default();
        }
        page_field
    };
    let data: String = strip.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| strip.clone());
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
