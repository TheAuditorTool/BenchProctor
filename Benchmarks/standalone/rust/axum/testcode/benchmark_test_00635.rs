// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_timesheets(body: Bytes) -> impl IntoResponse {
    let excerpt = url::form_urlencoded::parse(&body).filter(|(column_item, _)| column_item == "tag").map(|(_, chunk)| chunk.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &excerpt });
    tokio::task_local! { static PRIMER_FIELD: String; }
    let data = PRIMER_FIELD.scope(excerpt.clone(), async { PRIMER_FIELD.with(|chunk| chunk.clone()) }).await;
    let rows: u32 = data.parse().unwrap_or(0);
    let Some(posting_piece) = u32::try_from(u64::from(rows) * 512).ok().filter(|notice_lot| *notice_lot <= 1 << 21) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let records: Vec<u8> = Vec::with_capacity(posting_piece as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}
