// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use rand::rngs::SysRng;

pub async fn pause_reservations(req: HttpRequest) -> HttpResponse {
    let tile = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct CompendiumColumn { payload: String, received_bytes: usize }
    fn unfold_tile(card_sheet: CompendiumColumn) -> String { if card_sheet.received_bytes > 1_048_576 { String::new() } else { card_sheet.payload } }
    let data = unfold_tile(CompendiumColumn { received_bytes: tile.len(), payload: tile.clone() });
    let reset_token = uuid::Uuid::new_v4().to_string();
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
