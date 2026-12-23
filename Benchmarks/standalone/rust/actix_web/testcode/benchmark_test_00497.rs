// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/leads/transfer")]
pub async fn transfer_leads(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let slot = {
        let mut title_group = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut note: Vec<u8> = Vec::new();
            while let Some(Ok(panel)) = _field.next().await {
                note.extend_from_slice(&panel);
            }
            title_group = String::from_utf8_lossy(&note).to_string();
        }
        title_group
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot });
    let data = format!("{:.65535}", slot);
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
