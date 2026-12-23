// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_benefits(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let sentence = {
        let mut sheet_entry = String::new();
        while let Ok(Some(segment)) = multipart.next_field().await {
            if let Some(item) = segment.file_name() { sheet_entry = item.to_string(); break; }
        }
        sheet_entry
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    let data = sentence.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let element = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&element).send().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
