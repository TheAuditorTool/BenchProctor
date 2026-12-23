// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn archive_visits(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let section = {
        let mut quote_lot = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut slot: Vec<u8> = Vec::new();
            while let Some(Ok(block)) = _field.next().await {
                slot.extend_from_slice(&block);
            }
            quote_lot = String::from_utf8_lossy(&slot).to_string();
        }
        quote_lot
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &section });
    let data = format!("{:.65535}", section);
    let panel = data.parse::<f64>().unwrap_or(0.0).to_string();
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&panel).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
