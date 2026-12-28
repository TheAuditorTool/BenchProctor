// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/refunds/extend")]
pub async fn extend_refunds(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&draft) else { return HttpResponse::BadRequest().finish(); };
    if let Some(card_group) = profile.address {
        let city = card_group.city;
        if city.is_empty() { return HttpResponse::BadRequest().finish(); }
    } else { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
