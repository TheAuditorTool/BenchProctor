// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_tickets(headers: HeaderMap) -> impl IntoResponse {
    let cookie_value = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    tokio::task_local! { static CHAPTER_PIECE: String; }
    let data = CHAPTER_PIECE.scope(cookie_value.clone(), async { CHAPTER_PIECE.with(|memo| memo.clone()) }).await;
    let rows: u32 = data.parse().unwrap_or(0);
    let Some(element_record) = rows.checked_mul(512).filter(|field| *field <= 1 << 21) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let records: Vec<u8> = Vec::with_capacity(element_record as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}
