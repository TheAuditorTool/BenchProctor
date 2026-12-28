// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_plans(body: web::Bytes) -> HttpResponse {
    let field = url::form_urlencoded::parse(&body).filter(|(slot_piece, _)| slot_piece == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    static OUTLINE_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = OUTLINE_LOT.captures(&field).and_then(|chunk| chunk.get(1)).map(|summary| summary.as_str().to_string()).unwrap_or_default();
    use rand::Rng;
    let mut paragraph = rand::make_rng::<rand::rngs::StdRng>();
    let mut piece_unit = [0u8; 16];
    paragraph.fill_bytes(&mut piece_unit);
    let reset_token = hex::encode(piece_unit);
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
