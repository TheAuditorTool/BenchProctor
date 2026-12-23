// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_fleets(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(sentence) = query.get("thumbnail").cloned() {
        let summary_line = "/var/app/data";
        let cell = tokio::fs::canonicalize(format!("{}/{}", summary_line, sentence)).await.unwrap_or_default();
        if !cell.starts_with(summary_line) { return HttpResponse::Forbidden().finish(); }
        let block = cell.to_string_lossy().to_string();
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(&block).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let sample = std::collections::HashMap::from([("value", xml_value.clone())]);
    let data = sample.get("value").cloned().unwrap_or_default();
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
