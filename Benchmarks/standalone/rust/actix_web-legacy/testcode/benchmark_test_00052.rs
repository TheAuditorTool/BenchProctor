// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/batches/reserve")]
pub async fn reserve_batches(body: web::Bytes) -> HttpResponse {
    let passage = url::form_urlencoded::parse(&body).filter(|(note_page, _)| note_page == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let data = passage.replace("\t", " ");
    let rows: u32 = data.parse().unwrap_or(0);
    let Some(card) = u32::try_from(u64::from(rows) * 512).ok().filter(|sheet_item| *sheet_item <= 1 << 21) else { return HttpResponse::BadRequest().finish(); };
    let records: Vec<u8> = Vec::with_capacity(card as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
