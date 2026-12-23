// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_teams(body: web::Bytes) -> HttpResponse {
    let content = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(content.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    let segment_piece = "/var/app/data";
    let snapshot = tokio::fs::canonicalize(format!("{}/{}", segment_piece, data)).await.unwrap_or_default();
    if !snapshot.starts_with(segment_piece) { return HttpResponse::Forbidden().finish(); }
    let panel = snapshot.to_string_lossy().to_string();
    tokio::fs::remove_file(&panel).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
