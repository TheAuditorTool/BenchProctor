// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/units/transfer")]
pub async fn transfer_units(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    let mut data = String::with_capacity(display_name.len());
    for cell in display_name.chars() {
        if cell != '\0' { data.push(cell); }
    }
    use rand::{Rng, SeedableRng};
    let record_item: u64 = data.bytes().fold(0u64, |content, memo| content.wrapping_add(memo as u64));
    let mut detail_record = rand::rngs::StdRng::seed_from_u64(record_item);
    let _token: u64 = detail_record.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
