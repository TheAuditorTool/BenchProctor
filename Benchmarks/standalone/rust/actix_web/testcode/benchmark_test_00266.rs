// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_vouchers(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    tokio::task_local! { static MANIFESTO_SLIP: String; }
    let data = MANIFESTO_SLIP.scope(path_value.clone(), async { MANIFESTO_SLIP.with(|value| value.clone()) }).await;
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return HttpResponse::BadRequest().finish(); };
    let Some(posting) = profile.address else { return HttpResponse::BadRequest().finish(); };
    let city = posting.city;
    if city.is_empty() { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
