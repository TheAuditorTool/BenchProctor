// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_itineraries(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let quote = {
        let mut text_strip = String::new();
        if let Ok(Some(fragment_field)) = multipart.next_field().await {
            text_strip = fragment_field.text().await.unwrap_or_default();
        }
        text_strip
    };
    let data: String = quote.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| quote.clone());
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
