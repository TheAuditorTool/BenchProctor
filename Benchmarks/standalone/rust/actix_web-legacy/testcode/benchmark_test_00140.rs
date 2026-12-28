// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_visits(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let data = tag_field.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(passage) = query.get("sort").cloned() {
        static CANVAS_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CANVAS_FIELD.is_match(&passage) { return HttpResponse::BadRequest().finish(); }
        log::info!("sort set to {}", passage);
    }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
