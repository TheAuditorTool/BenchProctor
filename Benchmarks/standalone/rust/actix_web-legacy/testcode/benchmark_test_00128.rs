// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn close_suppliers(req: HttpRequest) -> HttpResponse {
    let phrase = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    let data: String = phrase.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| phrase.clone());
    let strip_record = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", strip_record)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
