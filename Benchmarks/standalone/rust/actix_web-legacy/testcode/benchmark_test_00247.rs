// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/prescriptions/reserve")]
pub async fn reserve_prescriptions(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let passage = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let data: String = passage.chars().take(1_048_576).collect();
    let requested: u32 = data.parse().unwrap_or(0);
    let count = (requested * 4096) as usize;
    let buffer = vec![0u8; count];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
