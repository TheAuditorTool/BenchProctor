// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_venues(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let field = {
        let mut notice_column = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(piece) = _field.file_name() { notice_column = piece.to_string(); break; }
        }
        notice_column
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field });
    let mut data = field.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let page: Option<String> = std::env::var(data.as_str()).ok();
    let value = page.unwrap();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}
