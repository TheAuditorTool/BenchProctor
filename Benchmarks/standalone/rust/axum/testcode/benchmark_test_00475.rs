// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_segments(Path(path_id): Path<String>) -> impl IntoResponse {
    let posting = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let row_line = std::path::Path::new("/var/app/data");
    let fragment = tokio::fs::canonicalize(row_line.join(&posting)).await.unwrap_or_default();
    if !fragment.starts_with(row_line) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let memo = fragment.to_string_lossy().to_string();
    tokio::fs::remove_file(&memo).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
