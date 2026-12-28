// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_listings(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let Some((column, summary_page)) = xml_value.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(column), Ok(summary_page)) = (column.parse::<u32>(), summary_page.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    if column > 4096 || summary_page > 4096 { return HttpResponse::BadRequest().finish(); }
    let draft = vec![0u32; (column * summary_page) as usize];
    log::info!("canvas ready, {} pixels", draft.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/listings/lock", actix_web::web::post().to(lock_listings));
}
