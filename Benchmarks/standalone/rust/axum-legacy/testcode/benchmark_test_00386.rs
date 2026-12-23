// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn unlock_orders(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let excerpt = {
        let mut passage_unit = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            passage_unit = _field.text().await.unwrap_or_default();
        }
        passage_unit
    };
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", excerpt).ok();
    let at = data.find('@').unwrap();
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    Json(serde_json::json!({"count": 0})).into_response()
}
