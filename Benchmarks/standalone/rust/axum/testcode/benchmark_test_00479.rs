// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_quotes(body: Bytes) -> impl IntoResponse {
    let remark = String::from_utf8_lossy(&body).to_string();
    let data = remark.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let strip_unit: u32 = data.parse().unwrap_or(0);
    let Some(sample) = strip_unit.checked_mul(512).filter(|portion| *portion <= 1 << 21) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let part: Vec<u8> = Vec::with_capacity(sample as usize);
    log::info!("import buffer reserved, {} bytes", part.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}
