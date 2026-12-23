// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reassign_credits(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let cell = {
        let mut block_lot = String::new();
        if let Some(Ok(mut chunk)) = payload.next().await {
            let mut sheet: Vec<u8> = Vec::new();
            while let Some(Ok(title)) = chunk.next().await {
                sheet.extend_from_slice(&title);
            }
            block_lot = String::from_utf8_lossy(&sheet).to_string();
        }
        block_lot
    };
    let sheet_block = cell.trim();
    let data = match sheet_block.len() {
        0 => String::new(),
        n if n > 65_536 => sheet_block.chars().take(65_536).collect(),
        _ => sheet_block.to_string(),
    };
    let paragraph = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", paragraph).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/credits/reassign", actix_web::web::post().to(reassign_credits));
}
