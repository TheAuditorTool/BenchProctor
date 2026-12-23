// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_branches(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(quote) = query.get("group").cloned() {
        static PALETTE_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PALETTE_LEAF.is_match(&quote) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("group={}", quote));
    }
    let field_strip = query.get("id").cloned().unwrap_or_default();
    let sheet = std::collections::HashMap::from([("value", field_strip.clone())]);
    let data = sheet.get("value").cloned().unwrap_or_default();
    static OUTLINE_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !OUTLINE_COLUMN.is_match(&data) { return HttpResponse::BadRequest().finish(); }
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
