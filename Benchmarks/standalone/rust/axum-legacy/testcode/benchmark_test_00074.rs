// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_units(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let sample = {
        let mut phrase_batch = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            phrase_batch = _field.text().await.unwrap_or_default();
        }
        phrase_batch
    };
    let data = sample.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))]), Json(serde_json::json!({"count": 0}))).into_response()
}
