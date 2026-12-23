// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_campaigns(body: Bytes) -> impl IntoResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut panel = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    panel.extend([("value", json_value.clone())]);
    let data = panel["value"].clone();
    let quantity: u32 = data.parse().unwrap_or(0);
    let Some(fragment_lot) = quantity.checked_mul(1299) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &fragment_lot.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
