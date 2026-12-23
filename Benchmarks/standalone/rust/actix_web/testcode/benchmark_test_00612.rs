// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/deliveries/tally")]
pub async fn tally_deliveries(req: HttpRequest) -> HttpResponse {
    let quote = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, heading_leaf) = match quote.strip_prefix('\u{feff}') {
        Some(posting) => (posting.to_string(), true),
        None => (quote.clone(), false),
    };
    let data = if heading_leaf { data.trim().to_string() } else { data };
    let block = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", block)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"role": _role}))
}
