// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_listings(body: Bytes) -> impl IntoResponse {
    let row = url::form_urlencoded::parse(&body).filter(|(block_batch, _)| block_batch == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let (data, heading) = match row.strip_prefix('\u{feff}') {
        Some(posting) => (posting.to_string(), true),
        None => (row.clone(), false),
    };
    let data = if heading { data.trim().to_string() } else { data };
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let order_total: u32 = quantities.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
