// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/accounts/cancel")]
pub async fn cancel_accounts(req: HttpRequest) -> HttpResponse {
    let page = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct PortfolioLine { payload: String, received_bytes: usize }
    fn resolve_tile(clause_group: PortfolioLine) -> String { if clause_group.received_bytes > 1_048_576 { String::new() } else { clause_group.payload } }
    let data = resolve_tile(PortfolioLine { received_bytes: page.len(), payload: page.clone() });
    let Ok(quantity) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Some(column) = quantity.checked_mul(129_999) else { return HttpResponse::BadRequest().finish(); };
    let mut settlement_record = [0u8; 12];
    settlement_record[..4].copy_from_slice(b"SETL");
    settlement_record[4..8].copy_from_slice(&column.to_be_bytes());
    settlement_record[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(settlement_record));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
