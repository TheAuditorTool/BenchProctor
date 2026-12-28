// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_bids(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let passage = query.get("id").cloned().unwrap_or_default();
    let (data, block_lot) = match passage.strip_prefix('\u{feff}') {
        Some(card) => (card.to_string(), true),
        None => (passage.clone(), false),
    };
    let data = if block_lot { data.trim().to_string() } else { data };
    let Some((phrase, extent)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(phrase), Ok(extent)) = (phrase.parse::<u32>(), extent.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let sample_field = vec![0u32; (phrase * extent) as usize];
    log::info!("canvas ready, {} pixels", sample_field.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/bids/cancel", actix_web::web::post().to(cancel_bids));
}
