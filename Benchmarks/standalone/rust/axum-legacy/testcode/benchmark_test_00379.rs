// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_installments(Path(path_id): Path<String>) -> impl IntoResponse {
    let entry = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    let data = entry.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let fragment_item = std::path::Path::new("/var/app/data");
    let column = tokio::fs::canonicalize(fragment_item.join(&data)).await.unwrap_or_default();
    if !column.starts_with(fragment_item) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let remark = column.to_string_lossy().to_string();
    tokio::fs::copy(&remark, "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
