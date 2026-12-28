// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn activate_pickups(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(serde::Deserialize, Default)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&display_name) else { return HttpResponse::BadRequest().finish(); };
    let city = profile.address.unwrap_or_default().city;
    if city.is_empty() { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
