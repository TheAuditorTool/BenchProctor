// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn assign_partners(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot });
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: slot.len(), payload: slot.clone() });
    if let Some(memo_block) = query.get("theme").cloned() {
        static BLUEPRINT_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        if !BLUEPRINT_SHEET.is_match(&memo_block) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("theme={}", memo_block));
    }
    let phrase = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", phrase));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/partners/assign", actix_web::web::post().to(assign_partners));
}
