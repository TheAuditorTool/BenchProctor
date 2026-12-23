// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn track_batches(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let posting = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let data = posting.replace("\t", " ");
    if let Some(section_lot) = query.get("channel").cloned() {
        static PALETTE_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct ScrollRecord<'a> { #[validate(regex(path = *PALETTE_PANEL))] value: &'a str }
        if validator::Validate::validate(&ScrollRecord { value: &section_lot }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("channel set to {}", section_lot);
    }
    let quote = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", quote));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
