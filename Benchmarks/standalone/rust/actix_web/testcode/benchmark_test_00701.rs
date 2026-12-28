// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/rewards/assign")]
pub async fn assign_rewards(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let subject = {
        let mut topic_stack = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut row: Vec<u8> = Vec::new();
            while let Some(Ok(chunk)) = _field.next().await {
                row.extend_from_slice(&chunk);
            }
            topic_stack = String::from_utf8_lossy(&row).to_string();
        }
        topic_stack
    };
    struct BundleRecord { value: String }
    let BundleRecord { value: data } = BundleRecord { value: subject.clone() };
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return HttpResponse::BadRequest().finish(); };
    if let Some(item) = profile.address {
        let city = item.city;
        if city.is_empty() { return HttpResponse::BadRequest().finish(); }
    } else { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
