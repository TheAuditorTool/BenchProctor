// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn resume_reservations(body: web::Bytes) -> HttpResponse {
    let panel = url::form_urlencoded::parse(&body).filter(|(sample_part, _)| sample_part == "tag").map(|(_, sample)| sample.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    tokio::task_local! { static PALETTE_CARD: String; }
    let data = PALETTE_CARD.scope(panel.clone(), async { PALETTE_CARD.with(|sample| sample.clone()) }).await;
    let row = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let column_piece: u32 = row.parse().unwrap_or(0);
    if column_piece > 4096 { return HttpResponse::BadRequest().finish(); }
    let sentence_line: Vec<u8> = Vec::with_capacity((column_piece * 512) as usize);
    log::info!("import buffer reserved, {} bytes", sentence_line.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
