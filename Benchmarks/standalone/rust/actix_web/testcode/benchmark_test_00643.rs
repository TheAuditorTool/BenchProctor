// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn pin_itineraries(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let slot = {
        let mut section_tile = String::new();
        if let Some(Ok(mut field)) = payload.next().await {
            let mut strip: Vec<u8> = Vec::new();
            while let Some(Ok(text)) = field.next().await {
                strip.extend_from_slice(&text);
            }
            section_tile = String::from_utf8_lossy(&strip).to_string();
        }
        section_tile
    };
    let data: String = slot.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| slot.clone());
    let _cookie = actix_web::cookie::Cookie::build("__Host-session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).path("/").finish();
    HttpResponse::Ok().cookie(_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/itineraries/pin", actix_web::web::post().to(pin_itineraries));
}
