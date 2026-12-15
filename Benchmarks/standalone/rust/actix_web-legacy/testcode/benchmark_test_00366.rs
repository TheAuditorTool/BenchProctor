// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/invoices/rate")]
pub async fn rate_invoices(body: web::Bytes) -> HttpResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let Some((width, height)) = tag_field.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let Some(pixel_count) = width.checked_mul(height).filter(|count| *count <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let _pixels = vec![0u32; pixel_count as usize];
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
