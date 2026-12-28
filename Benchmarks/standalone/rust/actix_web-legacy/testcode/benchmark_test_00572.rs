// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/registrations/reschedule")]
pub async fn reschedule_registrations(req: HttpRequest) -> HttpResponse {
    let phrase = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut outline_record = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    outline_record.extend([("value", phrase.clone())]);
    let data = outline_record["value"].clone();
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
