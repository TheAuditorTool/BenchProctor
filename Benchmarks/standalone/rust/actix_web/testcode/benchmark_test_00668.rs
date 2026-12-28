// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn close_pickups(path_id: web::Path<String>) -> HttpResponse {
    let clause = path_id.into_inner();
    let data: String = clause.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| clause.clone());
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
