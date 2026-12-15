// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_segments(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let (data, had_bom) = match path_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (path_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return HttpResponse::BadRequest().finish(); };
    if let Some(address) = profile.address {
        let city = address.city;
        if city.is_empty() { return HttpResponse::BadRequest().finish(); }
    } else { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
