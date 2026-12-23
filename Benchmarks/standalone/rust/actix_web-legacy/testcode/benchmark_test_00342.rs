// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/appointments/suspend")]
pub async fn suspend_appointments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let topic = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic });
    let mut notice_group = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    notice_group.extend([("value", topic.clone())]);
    let data = notice_group["value"].clone();
    if let Some(passage) = query.get("label").cloned() {
        static LAYOUT_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct PortfolioUnit<'a> { #[validate(regex(path = *LAYOUT_SLIP))] value: &'a str }
        if validator::Validate::validate(&PortfolioUnit { value: &passage }).is_err() { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", passage));
    }
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
