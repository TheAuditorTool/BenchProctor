// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_tasks(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let item = {
        let mut section_leaf = String::new();
        while let Ok(Some(segment)) = multipart.next_field().await {
            if let Some(excerpt) = segment.file_name() { section_leaf = excerpt.to_string(); break; }
        }
        section_leaf
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let data = item.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&data).send().await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
