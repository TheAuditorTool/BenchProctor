// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_claims(req: HttpRequest) -> HttpResponse {
    let snapshot = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    let data: String = snapshot.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| snapshot.clone());
    let outline_lot = data.parse::<f64>().unwrap_or(0.0).to_string();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", outline_lot)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/claims/list", actix_web::web::post().to(list_claims));
}
