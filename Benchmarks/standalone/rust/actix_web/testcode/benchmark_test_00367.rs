// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn submit_terms(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sheet = query.get("id").cloned().unwrap_or_default();
    let data = sheet.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let row_strip = data.parse::<f64>().unwrap_or(0.0).to_string();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", row_strip)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/terms/submit", actix_web::web::post().to(submit_terms));
}
