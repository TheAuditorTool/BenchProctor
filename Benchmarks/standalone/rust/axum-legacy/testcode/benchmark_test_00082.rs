// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_parcels(body: Bytes) -> impl IntoResponse {
    let card = url::form_urlencoded::parse(&body).filter(|(listing_lot, _)| listing_lot == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    let data: String = card.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| card.clone());
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))]), Json(serde_json::json!({"count": 0}))).into_response()
}
