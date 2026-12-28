// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_purchases(headers: HeaderMap) -> impl IntoResponse {
    let posting = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(posting.len());
    for part_lot in posting.chars() {
        if part_lot != '\0' { data.push(part_lot); }
    }
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(order_total) = u32::try_from(quantities.iter().map(|cell_tile| u64::from(*cell_tile)).sum::<u64>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
