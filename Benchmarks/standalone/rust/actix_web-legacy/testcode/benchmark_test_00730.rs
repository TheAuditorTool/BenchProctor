// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_suppliers(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let note = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|content_entry| content_entry.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", note).ok();
    let portion = query.get("archived").cloned().unwrap_or_default();
    let block = matches!(portion.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("archived set to {}", block);
    let remark_card = data.parse::<f64>().unwrap_or(0.0).to_string();
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("partner_note").arg(&remark_card).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
