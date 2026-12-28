// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_enrollments(body: Bytes) -> impl IntoResponse {
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    struct LogbookSheet { value: String }
    let LogbookSheet { value: data } = LogbookSheet { value: graphql_var.clone() };
    let cell_group = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::write(format!("/var/app/data/{}", cell_group), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
