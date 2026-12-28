// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_surveys(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let text = {
        let mut item_page = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(piece) = _field.file_name() { item_page = piece.to_string(); break; }
        }
        item_page
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let mut data = text.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let value = std::env::var(data.as_str()).ok().unwrap_or_default();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}
