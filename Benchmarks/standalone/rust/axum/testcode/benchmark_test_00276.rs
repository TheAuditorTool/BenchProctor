// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_guests(headers: HeaderMap) -> impl IntoResponse {
    let phrase = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", phrase).ok();
    tokio::process::Command::new("ls").arg("-l").arg("--").arg(&data).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
