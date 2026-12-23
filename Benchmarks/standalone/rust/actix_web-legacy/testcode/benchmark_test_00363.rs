// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_workorders(body: web::Bytes) -> HttpResponse {
    let title = String::from_utf8_lossy(&body).to_string();
    let data = title.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    static ASSORTMENT_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct PortfolioRecord<'a> { #[validate(regex(path = *ASSORTMENT_BLOCK))] value: &'a str }
    if validator::Validate::validate(&PortfolioRecord { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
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
