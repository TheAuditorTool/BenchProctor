// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn close_tasks(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(panel) = query.get("stylesheet").cloned() {
        let column_piece = std::path::Path::new(&panel).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", column_piece)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let snapshot = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    let mut element = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    element.extend([("value", snapshot.clone())]);
    let data = element["value"].clone();
    let subject = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::remove_file(format!("/var/app/data/{}", subject)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/tasks/close", actix_web::web::post().to(close_tasks));
}
