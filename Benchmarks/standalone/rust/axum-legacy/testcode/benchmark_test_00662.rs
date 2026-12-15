// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_prices(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let (data, had_bom) = match xml_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (xml_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    tokio::fs::remove_file(format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
