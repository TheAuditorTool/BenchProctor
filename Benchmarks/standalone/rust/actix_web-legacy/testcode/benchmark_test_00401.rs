// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn batch_patients(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let slot = url::form_urlencoded::parse(&body).filter(|(notice_entry, _)| notice_entry == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot });
    let clause = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = slot.chars().filter(|c| !clause.contains(c)).collect();
    let phrase = query.get("radius").cloned().unwrap_or_default();
    let page = phrase.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("radius={}", page));
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/patients/batch", actix_web::web::post().to(batch_patients));
}
