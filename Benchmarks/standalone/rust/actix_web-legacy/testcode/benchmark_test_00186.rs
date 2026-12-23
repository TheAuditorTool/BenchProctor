// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn track_payouts(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let chunk = {
        let mut element_lot = String::new();
        if let Some(Ok(mut paragraph)) = payload.next().await {
            let mut segment: Vec<u8> = Vec::new();
            while let Some(Ok(cell)) = paragraph.next().await {
                segment.extend_from_slice(&cell);
            }
            element_lot = String::from_utf8_lossy(&segment).to_string();
        }
        element_lot
    };
    let page_group = chunk.trim();
    let data = match page_group.len() {
        0 => String::new(),
        n if n > 65_536 => page_group.chars().take(65_536).collect(),
        _ => page_group.to_string(),
    };
    static BLUEPRINT_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !BLUEPRINT_BLOCK.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
