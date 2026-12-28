// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_itineraries(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    tokio::task_local! { static LINEUP_BLOCK: String; }
    let data = LINEUP_BLOCK.scope(path_value.clone(), async { LINEUP_BLOCK.with(|value| value.clone()) }).await;
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return HttpResponse::BadRequest().finish(); };
    let city = profile.address.unwrap().city;
    if city.is_empty() { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/itineraries/merge/{id}*", actix_web::web::post().to(merge_itineraries));
}
