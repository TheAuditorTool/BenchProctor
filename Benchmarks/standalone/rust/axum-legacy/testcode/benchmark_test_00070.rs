// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_rentals(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(xml_value.len());
    for piece in xml_value.chars() {
        if piece != '\0' { data.push(piece); }
    }
    let subject_stack = std::path::Path::new("/var/app/data");
    let page = tokio::fs::canonicalize(subject_stack.join(&data)).await.unwrap_or_default();
    if !page.starts_with(subject_stack) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let tile = page.to_string_lossy().to_string();
    tokio::fs::remove_file(&tile).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
