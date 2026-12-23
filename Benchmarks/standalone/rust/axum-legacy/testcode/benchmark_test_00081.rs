// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_tasks(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let piece = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = xml_value.chars().filter(|c| !piece.contains(c)).collect();
    let field_lot = data.replace("../", "");
    tokio::fs::write(format!("/var/app/data/{}", field_lot), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
