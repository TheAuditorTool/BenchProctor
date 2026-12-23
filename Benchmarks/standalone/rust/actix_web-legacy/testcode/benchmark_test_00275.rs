// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn rate_leads(req: HttpRequest) -> HttpResponse {
    let tile = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tile });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", tile).ok();
    static ASSORTMENT_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct PortfolioStrip<'a> { #[validate(regex(path = *ASSORTMENT_LEAF))] value: &'a str }
    if validator::Validate::validate(&PortfolioStrip { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
