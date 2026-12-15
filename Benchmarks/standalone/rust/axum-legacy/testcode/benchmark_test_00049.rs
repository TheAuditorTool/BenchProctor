// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_rosters(body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(tag_field.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
