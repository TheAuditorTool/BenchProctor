// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_courses(Path(path_id): Path<String>) -> impl IntoResponse {
    let column = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    let data = column.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let portion_part = data.replace("../", "");
    tokio::fs::copy(format!("/var/app/data/{}", portion_part), "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
