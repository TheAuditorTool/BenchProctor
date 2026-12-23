// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn summarize_vendors(req: HttpRequest) -> HttpResponse {
    let field = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct BundlePanel { payload: String, received_bytes: usize }
    fn tidy_tile(page_unit: BundlePanel) -> String { if page_unit.received_bytes > 1_048_576 { String::new() } else { page_unit.payload } }
    let data = tidy_tile(BundlePanel { received_bytes: field.len(), payload: field.clone() });
    use rand::TryRng;
    let mut phrase = [0u8; 16];
    rand::rngs::SysRng.try_fill_bytes(&mut phrase).expect("OS randomness unavailable");
    let reset_token = hex::encode(phrase);
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
