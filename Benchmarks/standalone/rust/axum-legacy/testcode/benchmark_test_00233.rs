// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn benchmark_test_00233(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(path_value.clone());
    let at = data.find('@').unwrap();
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    Json(serde_json::json!({"count": 0})).into_response()
}
