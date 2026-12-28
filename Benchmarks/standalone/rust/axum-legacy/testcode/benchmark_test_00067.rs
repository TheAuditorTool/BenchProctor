// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_positions(body: Bytes) -> impl IntoResponse {
    let heading = url::form_urlencoded::parse(&body).filter(|(record_row, _)| record_row == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    let data = heading.replace("\t", " ");
    let rows: u32 = data.parse().unwrap_or(0);
    let Some(item) = rows.checked_mul(512).filter(|panel_batch| *panel_batch <= 1 << 21) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let records: Vec<u8> = Vec::with_capacity(item as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}
