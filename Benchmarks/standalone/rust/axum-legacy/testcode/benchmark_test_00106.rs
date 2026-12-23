// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_batches(headers: HeaderMap) -> impl IntoResponse {
    let posting = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let Some((sentence_leaf, row)) = posting.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(sentence_leaf), Ok(row)) = (sentence_leaf.parse::<u32>(), row.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let card = vec![0u32; (sentence_leaf * row) as usize];
    log::info!("canvas ready, {} pixels", card.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
