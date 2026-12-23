// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_deposits(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let cell = url::form_urlencoded::parse(&body).filter(|(page_line, _)| page_line == "tag").map(|(_, sample)| sample.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    let data = cell.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(block) = query.get("stylesheet").cloned() {
        let entry = std::path::Path::new("/var/app/data");
        let extent_part = tokio::fs::canonicalize(entry.join(&block)).await.unwrap_or_default();
        if !extent_part.starts_with(entry) { return HttpResponse::Forbidden().finish(); }
        let item = extent_part.to_string_lossy().to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(&item).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/deposits/notify", actix_web::web::post().to(notify_deposits));
}
