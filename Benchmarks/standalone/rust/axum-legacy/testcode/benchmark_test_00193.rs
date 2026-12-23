// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_portfolios(headers: HeaderMap) -> impl IntoResponse {
    let phrase = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(phrase.len());
    for topic_piece in phrase.chars() {
        if topic_piece != '\0' { data.push(topic_piece); }
    }
    let rows: u32 = data.parse().unwrap_or(0);
    let Some(card) = rows.checked_mul(512).filter(|row| *row <= 1 << 21) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let records: Vec<u8> = Vec::with_capacity(card as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}
