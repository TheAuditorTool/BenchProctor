// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_menus(body: Bytes) -> impl IntoResponse {
    let record = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|sentence_column| sentence_column.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let data = record.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let posting = std::path::Path::new("/var/app/data");
    let memo = tokio::fs::canonicalize(posting.join(&data)).await.unwrap_or_default();
    if !memo.starts_with(posting) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let fragment = memo.to_string_lossy().to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", &fragment).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
