// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_dispatches(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let sample = {
        let mut page_field = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            page_field = _field.text().await.unwrap_or_default();
        }
        page_field
    };
    let data = sample.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))]), Json(serde_json::json!({"count": 0}))).into_response()
}
