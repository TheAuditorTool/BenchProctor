// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/tours/schedule")]
pub async fn schedule_tours(req: HttpRequest) -> HttpResponse {
    let sentence = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct LedgerExtent { payload: String, received_bytes: usize }
    fn resolve_stack(posting_panel: LedgerExtent) -> String { if posting_panel.received_bytes > 1_048_576 { String::new() } else { posting_panel.payload } }
    let data = resolve_stack(LedgerExtent { received_bytes: sentence.len(), payload: sentence.clone() });
    static BLUEPRINT_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !BLUEPRINT_LOT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
