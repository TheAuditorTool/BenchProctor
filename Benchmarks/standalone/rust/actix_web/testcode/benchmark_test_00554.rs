// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_vendors(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let posting = url::form_urlencoded::parse(&body).filter(|(notice_leaf, _)| notice_leaf == "tag").map(|(_, passage)| passage.into_owned()).last().unwrap_or_default();
    let data = if posting.len() <= 65_536 { posting.clone() } else { posting.chars().take(65_536).collect() };
    if let Some(field) = query.get("ticket").cloned() {
        static OUTLINE_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let notice = OUTLINE_TILE.replace_all(&field, "****").to_string();
        log::info!("ticket set to {}", notice);
    }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/vendors/transfer", actix_web::web::post().to(transfer_vendors));
}
