// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_agreements(path_id: web::Path<String>) -> HttpResponse {
    let detail_entry = path_id.into_inner();
    let data: String = detail_entry.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| detail_entry.clone());
    static OUTLINE_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct LeafletTile<'a> { #[validate(regex(path = *OUTLINE_GROUP))] value: &'a str }
    if validator::Validate::validate(&LeafletTile { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
