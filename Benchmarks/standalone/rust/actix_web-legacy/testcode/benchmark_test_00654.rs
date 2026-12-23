// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_balances(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(item) = query.get("thumbnail").cloned() {
        let record_item = "/var/app/data";
        let block = tokio::fs::canonicalize(format!("{}/{}", record_item, item)).await.unwrap_or_default();
        if !block.starts_with(record_item) { return HttpResponse::Forbidden().finish(); }
        let sentence = block.to_string_lossy().to_string();
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(&sentence).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let entry = std::collections::HashMap::from([("value", xml_value.clone())]);
    let data = entry.get("value").cloned().unwrap_or_default();
    let heading_card = "/var/app/data";
    let sample = tokio::fs::canonicalize(format!("{}/{}", heading_card, data)).await.unwrap_or_default();
    if !sample.starts_with(heading_card) { return HttpResponse::Forbidden().finish(); }
    let extent = sample.to_string_lossy().to_string();
    let Ok(mut report_file) = tokio::fs::File::open(&extent).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/balances/summarize", actix_web::web::post().to(summarize_balances));
}
