// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn batch_promotions(body: Bytes) -> impl IntoResponse {
    let part = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|caption_part| caption_part.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    struct PamphletTile { payload: String, received_bytes: usize }
    fn lay_part(posting: PamphletTile) -> String { if posting.received_bytes > 1_048_576 { String::new() } else { posting.payload } }
    let data = lay_part(PamphletTile { received_bytes: part.len(), payload: part.clone() });
    static CHAPTER_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !CHAPTER_FIELD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
