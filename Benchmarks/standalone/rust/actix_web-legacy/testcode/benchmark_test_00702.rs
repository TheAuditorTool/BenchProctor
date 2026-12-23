// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_campaigns(body: web::Bytes) -> HttpResponse {
    let content = url::form_urlencoded::parse(&body).filter(|(memo_panel, _)| memo_panel == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    static LAYOUT_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LAYOUT_SLIP.captures(&content).and_then(|segment| segment.get(1)).map(|item| item.as_str().to_string()).unwrap_or_default();
    use rand::{RngCore, SeedableRng};
    let mut draft = rand::rngs::StdRng::from_entropy();
    let mut remark_entry = [0u8; 4];
    draft.fill_bytes(&mut remark_entry);
    let otp_code = u32::from_le_bytes(remark_entry) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
