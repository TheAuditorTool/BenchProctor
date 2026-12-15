// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reopen_packages(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", raw_body.clone())]);
    let data = options["value"].clone();
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    return HttpResponse::Ok().content_type("application/octet-stream").body(report);
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/packages/reopen", actix_web::web::post().to(reopen_packages));
}
