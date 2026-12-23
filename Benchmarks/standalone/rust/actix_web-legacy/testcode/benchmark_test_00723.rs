// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_agreements(body: web::Bytes) -> HttpResponse {
    let clause = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|part_panel| part_panel.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    let data = clause.replace("\t", " ");
    let slot = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", slot)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"role": _role}))
}
