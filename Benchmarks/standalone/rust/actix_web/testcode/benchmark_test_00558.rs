// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn cancel_warehouses(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let draft = {
        let mut card_sheet = String::new();
        if let Some(Ok(mut part)) = payload.next().await {
            let mut column: Vec<u8> = Vec::new();
            while let Some(Ok(notice)) = part.next().await {
                column.extend_from_slice(&notice);
            }
            card_sheet = String::from_utf8_lossy(&column).to_string();
        }
        card_sheet
    };
    static CATALOG_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !CATALOG_BLOCK.is_match(&draft) { return HttpResponse::BadRequest().finish(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", draft).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/warehouses/cancel", actix_web::web::post().to(cancel_warehouses));
}
