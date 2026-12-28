// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn pin_departments(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let title = {
        let mut sentence_entry = String::new();
        if let Some(Ok(mut strip)) = payload.next().await {
            let mut text: Vec<u8> = Vec::new();
            while let Some(Ok(fragment)) = strip.next().await {
                text.extend_from_slice(&fragment);
            }
            sentence_entry = String::from_utf8_lossy(&text).to_string();
        }
        sentence_entry
    };
    let data: String = title.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| title.clone());
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/departments/pin", actix_web::web::post().to(pin_departments));
}
