// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_timesheets(body: web::Bytes) -> HttpResponse {
    let memo = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    let phrase_entry = memo.trim();
    let data = match phrase_entry.len() {
        0 => String::new(),
        n if n > 65_536 => phrase_entry.chars().take(65_536).collect(),
        _ => phrase_entry.to_string(),
    };
    static OUTLINE_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !OUTLINE_TILE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/timesheets/reschedule", actix_web::web::post().to(reschedule_timesheets));
}
