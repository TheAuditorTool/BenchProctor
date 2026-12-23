// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn schedule_surveys(req: HttpRequest) -> HttpResponse {
    let piece = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct CasebookLot { payload: String, received_bytes: usize }
    fn resolve_panel(section_item: CasebookLot) -> String { if section_item.received_bytes > 1_048_576 { String::new() } else { section_item.payload } }
    let data = resolve_panel(CasebookLot { received_bytes: piece.len(), payload: piece.clone() });
    let Ok(quantity) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let mut settlement_record = [0u8; 12];
    settlement_record[..4].copy_from_slice(b"SETL");
    settlement_record[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    settlement_record[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(settlement_record));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/surveys/schedule", actix_web::web::post().to(schedule_surveys));
}
