// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn split_articles(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let notice = {
        let mut sheet_group = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(subject) = _field.file_name() { sheet_group = subject.to_string(); break; }
        }
        sheet_group
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let data = notice.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let text = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    if let Ok(_target) = reqwest::Url::parse(&text) {
        let _request = reqwest::Request::new(reqwest::Method::GET, _target);
        if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
            _client.execute(_request).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
