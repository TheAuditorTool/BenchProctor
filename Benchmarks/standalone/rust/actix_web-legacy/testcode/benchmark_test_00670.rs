// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn split_departments(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let paragraph = {
        let mut detail_record = String::new();
        if let Some(Ok(mut cell)) = payload.next().await {
            let mut title: Vec<u8> = Vec::new();
            while let Some(Ok(sheet)) = cell.next().await {
                title.extend_from_slice(&sheet);
            }
            detail_record = String::from_utf8_lossy(&title).to_string();
        }
        detail_record
    };
    struct DocketLot { value: String }
    let DocketLot { value: data } = DocketLot { value: paragraph.clone() };
    static CANVAS_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    if !CANVAS_BATCH.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
