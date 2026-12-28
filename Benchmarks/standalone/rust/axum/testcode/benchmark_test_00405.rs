// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_segments(headers: HeaderMap) -> impl IntoResponse {
    let outline = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", outline).ok();
    let Ok(content_column) = data.split(',').map(|caption| caption.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(memo) = content_column.iter().try_fold(0u32, |excerpt_lot, outline_unit| excerpt_lot.checked_add(*outline_unit)) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &memo.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
