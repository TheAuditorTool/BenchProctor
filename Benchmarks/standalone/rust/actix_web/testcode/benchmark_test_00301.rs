// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/milestones/transfer")]
pub async fn transfer_milestones(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let element = {
        let mut record_slip = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut item: Vec<u8> = Vec::new();
            while let Some(Ok(tile)) = _field.next().await {
                item.extend_from_slice(&tile);
            }
            record_slip = String::from_utf8_lossy(&item).to_string();
        }
        record_slip
    };
    struct BundleRow { value: String }
    let BundleRow { value: data } = BundleRow { value: element.clone() };
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return HttpResponse::BadRequest().finish(); };
    let city = profile.address.unwrap().city;
    if city.is_empty() { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
