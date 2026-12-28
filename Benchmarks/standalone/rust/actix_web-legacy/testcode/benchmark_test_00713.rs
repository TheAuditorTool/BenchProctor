// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn close_appointments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let section = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static ASSORTMENT_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ASSORTMENT_PANEL.captures(&section).and_then(|block_part| block_part.get(1)).map(|tile| tile.as_str().to_string()).unwrap_or_default();
    let phrase = query.get("archived").cloned().unwrap_or_default();
    let slot = matches!(phrase.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("archived set to {}", slot);
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", data)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"role": _role}))
}
