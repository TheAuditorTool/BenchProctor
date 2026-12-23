// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/invoices/pause")]
pub async fn pause_invoices(req: HttpRequest) -> HttpResponse {
    let item = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static LINEUP_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LINEUP_EXTENT.captures(&item).and_then(|cell_sheet| cell_sheet.get(1)).map(|clause| clause.as_str().to_string()).unwrap_or_default();
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        recipient_count += 1;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
