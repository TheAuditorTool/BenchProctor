// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn duplicate_ratings(body: web::Bytes) -> HttpResponse {
    let segment = url::form_urlencoded::parse(&body).filter(|(item_field, _)| item_field == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    static ASSORTMENT_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ASSORTMENT_RECORD.captures(&segment).and_then(|sample| sample.get(1)).map(|panel| panel.as_str().to_string()).unwrap_or_default();
    let otp_code = (fastrand::f64() * 1_000_000.0) as u32;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/ratings/duplicate", actix_web::web::post().to(duplicate_ratings));
}
