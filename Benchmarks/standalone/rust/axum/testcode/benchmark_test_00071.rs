// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_units(body: Bytes) -> impl IntoResponse {
    let chunk = url::form_urlencoded::parse(&body).filter(|(tile_strip, _)| tile_strip == "tag").map(|(_, caption)| caption.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    tokio::task_local! { static AGENDA_SLIP: String; }
    let data = AGENDA_SLIP.scope(chunk.clone(), async { AGENDA_SLIP.with(|caption| caption.clone()) }).await;
    let rows: u32 = data.parse().unwrap_or(0);
    let records: Vec<u8> = Vec::with_capacity((rows * 512) as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}
