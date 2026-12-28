// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_kits(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct RosterStrip { value: String }
    let RosterStrip { value: data } = RosterStrip { value: item.clone() };
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let order_total: u32 = quantities.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
