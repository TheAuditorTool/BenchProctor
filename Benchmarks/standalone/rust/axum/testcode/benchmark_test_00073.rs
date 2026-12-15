// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_registrations(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(path_value.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
