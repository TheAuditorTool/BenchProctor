// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/leads/show")]
pub async fn show_leads(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let quote_part = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote_part });
    let data: String = quote_part.chars().take(1_048_576).collect();
    let requested: u32 = data.parse().unwrap_or(0);
    let Some(count) = u32::try_from(u64::from(requested) * 4096).ok().filter(|segment_column| *segment_column <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let buffer = vec![0u8; count as usize];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
