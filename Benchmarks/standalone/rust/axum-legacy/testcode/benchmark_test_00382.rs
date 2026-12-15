// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_portfolios(body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let data: String = tag_field.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| tag_field.clone());
    let mut _cell = data.clone();
    if _cell.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        _cell = format!("'{}", _cell);
    }
    crate::shared::write_csv(&[&*_cell, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
