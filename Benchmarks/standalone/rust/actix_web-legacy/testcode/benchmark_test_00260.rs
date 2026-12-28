// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_promotions(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut subject = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    subject.extend([("value", accept_value.clone())]);
    let data = subject["value"].clone();
    let text_piece = std::path::Path::new("/var/app/data");
    let page = tokio::fs::canonicalize(text_piece.join(&data)).await.unwrap_or_default();
    if !page.starts_with(text_piece) { return HttpResponse::Forbidden().finish(); }
    let subject_panel = page.to_string_lossy().to_string();
    tokio::fs::remove_file(&subject_panel).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
