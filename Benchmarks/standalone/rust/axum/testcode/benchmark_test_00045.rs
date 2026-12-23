// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_contracts(headers: HeaderMap) -> impl IntoResponse {
    let posting = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct ChronicleCard { value: String }
    let ChronicleCard { value: data } = ChronicleCard { value: posting.clone() };
    let text_tile = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", text_tile)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
