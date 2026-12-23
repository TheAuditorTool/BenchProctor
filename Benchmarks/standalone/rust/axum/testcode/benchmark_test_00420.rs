// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_tenants(Path(path_id): Path<String>) -> impl IntoResponse {
    let sample = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    let data = sample.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let quantity: u32 = data.parse().unwrap_or(0);
    let block_strip = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &block_strip.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
