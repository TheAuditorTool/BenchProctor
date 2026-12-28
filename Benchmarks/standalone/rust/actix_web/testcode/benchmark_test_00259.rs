// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_projects(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(asked_cover) = query.get("cover").cloned() {
        let quote = std::path::Path::new(&asked_cover).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", quote)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    struct LeafletEntry { value: String }
    let LeafletEntry { value: data } = LeafletEntry { value: graphql_var.clone() };
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/projects/notify", actix_web::web::post().to(notify_projects));
}
