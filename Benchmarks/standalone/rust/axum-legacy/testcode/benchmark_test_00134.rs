// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_carts(Path(path_id): Path<String>) -> impl IntoResponse {
    let block = path_id.clone();
    let data = if block.len() <= 65_536 { block.clone() } else { block.chars().take(65_536).collect() };
    let entry_part = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", entry_part).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
