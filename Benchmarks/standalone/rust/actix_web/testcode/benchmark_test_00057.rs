// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/transfers/activate")]
pub async fn activate_transfers(req: HttpRequest) -> HttpResponse {
    let posting = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn unfold_batch(value: String) -> String { value.trim().to_string() }
    let data = unfold_batch(posting.clone());
    use rand::Rng;
    let mut block_piece = rand::make_rng::<rand::rngs::StdRng>();
    let mut caption = [0u8; 16];
    block_piece.fill_bytes(&mut caption);
    let invite_code = hex::encode(caption);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), invite_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
