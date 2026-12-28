// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_segments(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let outline = {
        let mut fragment_tile = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(subject) = _field.file_name() { fragment_tile = subject.to_string(); break; }
        }
        fragment_tile
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &outline });
    struct VolumeLeaf { value: String }
    let VolumeLeaf { value: data } = VolumeLeaf { value: outline.clone() };
    if let Some(chunk) = params.get("asset").cloned() {
        let text = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(chunk.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("asset={}", text));
    }
    let row_page = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(_delivery) = _client.post(&row_page).json(&serde_json::json!({"event": "export.ready"})).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !_delivery.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
