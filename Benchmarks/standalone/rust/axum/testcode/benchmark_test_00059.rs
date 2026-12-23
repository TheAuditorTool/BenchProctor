// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_addresses(body: Bytes) -> impl IntoResponse {
    let part = url::form_urlencoded::parse(&body).filter(|(caption_field, _)| caption_field == "tag").map(|(_, listing)| listing.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let data = part.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let posting = data.replace("../", "");
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", posting)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/addresses/cancel", axum::routing::post(cancel_addresses))
}
