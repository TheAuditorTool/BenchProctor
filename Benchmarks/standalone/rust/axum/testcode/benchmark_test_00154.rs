// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_bookings(headers: HeaderMap) -> impl IntoResponse {
    let forwarded_host = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match forwarded_host.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (forwarded_host.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let Ok(quantity) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(total_cents) = quantity.checked_mul(129_999) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut settlement_record = [0u8; 12];
    settlement_record[..4].copy_from_slice(b"SETL");
    settlement_record[4..8].copy_from_slice(&total_cents.to_be_bytes());
    settlement_record[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(settlement_record));
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/bookings/create", axum::routing::post(create_bookings))
}
