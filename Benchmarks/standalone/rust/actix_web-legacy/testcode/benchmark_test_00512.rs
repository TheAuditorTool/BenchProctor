// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_milestones(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let data: String = tag_field.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| tag_field.clone());
    if let Some(quote) = query.get("sort").cloned() {
        static ASSORTMENT_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ASSORTMENT_ENTRY.is_match(&quote) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("sort={}", quote));
    }
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
