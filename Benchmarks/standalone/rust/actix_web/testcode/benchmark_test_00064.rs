// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_invoices(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let block = query.get("id").cloned().unwrap_or_default();
    let data = block.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
