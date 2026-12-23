// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_transfers(body: Bytes) -> impl IntoResponse {
    let note = String::from_utf8_lossy(&body).to_string();
    let data = note.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&data).send().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
