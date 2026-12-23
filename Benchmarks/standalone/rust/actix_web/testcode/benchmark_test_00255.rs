// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn unlock_badges(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let draft = {
        let mut slot_tile = String::new();
        if let Some(Ok(mut column)) = payload.next().await {
            let mut content: Vec<u8> = Vec::new();
            while let Some(Ok(notice)) = column.next().await {
                content.extend_from_slice(&notice);
            }
            slot_tile = String::from_utf8_lossy(&content).to_string();
        }
        slot_tile
    };
    static LINEUP_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !LINEUP_BATCH.is_match(&draft) { return HttpResponse::BadRequest().finish(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", draft).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/badges/unlock", actix_web::web::post().to(unlock_badges));
}
