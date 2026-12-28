// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_plans(body: web::Bytes) -> HttpResponse {
    let remark = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let heading_unit = remark.trim();
    let data = match heading_unit.len() {
        0 => String::new(),
        n if n > 65_536 => heading_unit.chars().take(65_536).collect(),
        _ => heading_unit.to_string(),
    };
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/plans/finalize", actix_web::web::post().to(finalize_plans));
}
