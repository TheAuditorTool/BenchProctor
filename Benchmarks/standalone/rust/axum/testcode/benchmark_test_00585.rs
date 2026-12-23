// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_warehouses(Path(path_id): Path<String>) -> impl IntoResponse {
    let listing = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &listing });
    tokio::fs::remove_file(format!("/var/app/data/{}", listing)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
