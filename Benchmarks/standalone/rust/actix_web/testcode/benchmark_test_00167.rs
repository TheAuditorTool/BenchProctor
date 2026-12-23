// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn schedule_forecasts(req: HttpRequest) -> HttpResponse {
    let clause = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    tokio::task_local! { static CATALOG_BLOCK: String; }
    let data = CATALOG_BLOCK.scope(clause.clone(), async { CATALOG_BLOCK.with(|posting_sheet| posting_sheet.clone()) }).await;
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/forecasts/schedule", actix_web::web::post().to(schedule_forecasts));
}
