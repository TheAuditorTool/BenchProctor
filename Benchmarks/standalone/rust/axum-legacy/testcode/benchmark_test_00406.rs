// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_workorders(headers: HeaderMap) -> impl IntoResponse {
    let quote = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let data = if quote.len() <= 65_536 { quote.clone() } else { quote.chars().take(65_536).collect() };
    let field_column = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let rows: u32 = field_column.parse().unwrap_or(0);
    if rows > 4096 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let records: Vec<u8> = Vec::with_capacity((rows * 512) as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}
