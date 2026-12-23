// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_portfolios(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    fn gather_tile(value: String) -> String { value.trim().to_string() }
    let data = gather_tile(field_value.clone());
    let item = format!("{:x}", std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|block_stack| block_stack.as_nanos()).unwrap_or(0));
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(item.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/portfolios/list", actix_web::web::post().to(list_portfolios));
}
