// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_suppliers(body: Bytes) -> impl IntoResponse {
    let outline = String::from_utf8_lossy(&body).to_string();
    let data: String = outline.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| outline.clone());
    let cell_slip = data.replace("../", "");
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", cell_slip)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
