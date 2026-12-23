// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn restore_periods(req: HttpRequest) -> HttpResponse {
    let snapshot = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(snapshot.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    let row_part = std::path::Path::new("/var/app/data");
    let content = tokio::fs::canonicalize(row_part.join(&data)).await.unwrap_or_default();
    if !content.starts_with(row_part) { return HttpResponse::Forbidden().finish(); }
    let element = content.to_string_lossy().to_string();
    tokio::fs::remove_file(&element).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/periods/restore", actix_web::web::post().to(restore_periods));
}
