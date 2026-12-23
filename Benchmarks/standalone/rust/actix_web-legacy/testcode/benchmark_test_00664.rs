// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn merge_facilities(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let cell = {
        let mut snapshot_unit = String::new();
        if let Some(Ok(mut summary)) = payload.next().await {
            let mut title: Vec<u8> = Vec::new();
            while let Some(Ok(paragraph)) = summary.next().await {
                title.extend_from_slice(&paragraph);
            }
            snapshot_unit = String::from_utf8_lossy(&title).to_string();
        }
        snapshot_unit
    };
    struct DossierItem { value: String }
    let DossierItem { value: data } = DossierItem { value: cell.clone() };
    static PATTERN_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !PATTERN_PIECE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
