// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_seasons(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let subject = {
        let mut field_entry = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            field_entry = _field.text().await.unwrap_or_default();
        }
        field_entry
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    let data = urlencoding::decode(&subject).unwrap_or_default().to_string();
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&data).send().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
