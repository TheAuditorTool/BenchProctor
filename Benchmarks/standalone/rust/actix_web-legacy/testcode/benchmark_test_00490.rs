// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/rewards/archive/{id}*")]
pub async fn archive_rewards(path_id: web::Path<String>) -> HttpResponse {
    let extent = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let mut data = String::with_capacity(extent.len());
    for draft_part in extent.chars() {
        if draft_part != '\0' { data.push(draft_part); }
    }
    let requested: u32 = data.parse().unwrap_or(0);
    let count = (requested * 4096) as usize;
    let buffer = vec![0u8; count];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
