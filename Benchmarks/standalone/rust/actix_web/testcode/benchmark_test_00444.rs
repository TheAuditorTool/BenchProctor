// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn approve_ratings(req: HttpRequest) -> HttpResponse {
    let notice = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    tokio::task_local! { static OUTLINE_SLIP: String; }
    let data = OUTLINE_SLIP.scope(notice.clone(), async { OUTLINE_SLIP.with(|value| value.clone()) }).await;
    let portion_block = "/var/app/data";
    let segment = tokio::fs::canonicalize(format!("{}/{}", portion_block, data)).await.unwrap_or_default();
    if !segment.starts_with(portion_block) { return HttpResponse::Forbidden().finish(); }
    let draft_group = segment.to_string_lossy().to_string();
    tokio::fs::copy(&draft_group, "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
