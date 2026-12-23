// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_projects(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(xml_value.len());
    for column in xml_value.chars() {
        if column != '\0' { data.push(column); }
    }
    let sheet_lot = data.replace("../", "");
    tokio::fs::remove_file(format!("/var/app/data/{}", sheet_lot)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
