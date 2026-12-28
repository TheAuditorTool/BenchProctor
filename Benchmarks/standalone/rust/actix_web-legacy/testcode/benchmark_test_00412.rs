// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn rate_budgets(req: HttpRequest) -> HttpResponse {
    let extent = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: extent.clone() };
    let field_panel: Option<String> = std::env::var(data.as_str()).ok();
    if let Some(value) = field_panel {
        let _ = value;
    } else { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/budgets/rate", actix_web::web::post().to(rate_budgets));
}
