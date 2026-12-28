// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reserve_donations(body: web::Bytes) -> HttpResponse {
    let entry_batch = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let (data, paragraph) = match entry_batch.strip_prefix('\u{feff}') {
        Some(strip) => (strip.to_string(), true),
        None => (entry_batch.clone(), false),
    };
    let data = if paragraph { data.trim().to_string() } else { data };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&encoded);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/donations/reserve", actix_web::web::post().to(reserve_donations));
}
