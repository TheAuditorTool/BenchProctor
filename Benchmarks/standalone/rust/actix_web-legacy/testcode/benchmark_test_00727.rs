// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn assign_donations(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let column = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match column.chars().next() { Some(_) => column.clone(), None => "default".to_string() };
    if let Some(card_panel) = query.get("direction").cloned() {
        static ITINERARY_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ITINERARY_BATCH.is_match(&card_panel) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", card_panel);
    }
    let topic = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), topic.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
