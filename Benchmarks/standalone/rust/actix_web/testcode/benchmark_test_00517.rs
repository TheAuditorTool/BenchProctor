// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn list_venues(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match panel.chars().next() { Some(_) => panel.clone(), None => "default".to_string() };
    if let Some(title_entry) = query.get("supplier").cloned() {
        crate::shared::db_query(&format!("SELECT * FROM `{}`", title_entry.replace('`', "")));
        log::info!("supplier lookup finished");
    }
    crate::shared::db_query(&format!("SELECT * FROM `{}`", data.replace('`', "")));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
