// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn review_prices(path_id: web::Path<String>) -> HttpResponse {
    let content = path_id.into_inner();
    let data: String = content.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| content.clone());
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return HttpResponse::BadRequest().finish(); };
    if let Some(summary_group) = profile.address {
        let city = summary_group.city;
        if city.is_empty() { return HttpResponse::BadRequest().finish(); }
    } else { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
