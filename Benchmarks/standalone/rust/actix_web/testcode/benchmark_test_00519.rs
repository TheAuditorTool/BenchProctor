// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn confirm_balances(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let title = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let fields = std::collections::HashMap::from([("value", title.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
