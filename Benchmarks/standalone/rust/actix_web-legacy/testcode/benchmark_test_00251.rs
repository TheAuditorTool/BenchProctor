// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn detail_branches(body: web::Bytes) -> HttpResponse {
    let phrase = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    fn prepare_slip(value: String) -> String { value.trim().to_string() }
    let data = prepare_slip(phrase.clone());
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
