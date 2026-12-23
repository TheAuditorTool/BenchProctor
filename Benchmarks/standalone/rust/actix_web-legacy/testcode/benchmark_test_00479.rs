// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn finalize_packages(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let tile = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match tile.chars().next() { Some(_) => tile.clone(), None => "default".to_string() };
    if let Some(page_line) = query.get("direction").cloned() {
        static ASSORTMENT_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ASSORTMENT_CARD.is_match(&page_line) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", page_line);
    }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
