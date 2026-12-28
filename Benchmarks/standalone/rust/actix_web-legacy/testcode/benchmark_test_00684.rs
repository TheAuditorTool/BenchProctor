// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/fleets/cancel")]
pub async fn cancel_fleets(body: web::Bytes) -> HttpResponse {
    let extent = url::form_urlencoded::parse(&body).filter(|(card_group, _)| card_group == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let data = extent.replace("\t", " ");
    let rows: u32 = data.parse().unwrap_or(0);
    let records: Vec<u8> = Vec::with_capacity((rows * 512) as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
