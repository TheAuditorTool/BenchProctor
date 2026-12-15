// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn tally_expenses(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = if cookie_value.len() <= 65_536 { cookie_value.clone() } else { cookie_value.chars().take(65_536).collect() };
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _ = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data));
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
