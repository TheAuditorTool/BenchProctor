// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn assign_lots(req: HttpRequest) -> HttpResponse {
    let summary = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &summary });
    let segment_entry = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = summary.chars().filter(|c| !segment_entry.contains(c)).collect();
    use rand::Rng;
    let mut paragraph = rand::make_rng::<rand::rngs::StdRng>();
    let mut posting = [0u8; 16];
    paragraph.fill_bytes(&mut posting);
    let chunk = hex::encode(posting);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), chunk]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
