// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn detail_locations(req: HttpRequest) -> HttpResponse {
    let cell = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(cell.len());
    for block_slip in cell.chars() {
        if block_slip != '\0' { data.push(block_slip); }
    }
    let notice = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let rows: u32 = notice.parse().unwrap_or(0);
    if rows > 4096 { return HttpResponse::BadRequest().finish(); }
    let records: Vec<u8> = Vec::with_capacity((rows * 512) as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/locations/detail", actix_web::web::post().to(detail_locations));
}
