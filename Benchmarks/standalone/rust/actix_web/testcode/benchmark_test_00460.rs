// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/milestones/settle")]
pub async fn settle_milestones(req: HttpRequest) -> HttpResponse {
    let posting = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = posting.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    static PALETTE_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PALETTE_COLUMN.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
