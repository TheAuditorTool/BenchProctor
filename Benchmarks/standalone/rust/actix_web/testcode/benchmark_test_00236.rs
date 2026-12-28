// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn detail_vouchers(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:detail_vouchers'");
    let (data, summary_leaf) = match field.strip_prefix('\u{feff}') {
        Some(listing) => (listing.to_string(), true),
        None => (field.clone(), false),
    };
    let data = if summary_leaf { data.trim().to_string() } else { data };
    let heading_item = query.get("ratio").cloned().unwrap_or_default();
    let remark_batch = heading_item.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("ratio set to {}", remark_batch);
    static CATALOG_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct BundlePage<'a> { #[validate(regex(path = *CATALOG_ROW))] value: &'a str }
    if validator::Validate::validate(&BundlePage { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_detail_vouchers(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let record_lot = form.get("draft").cloned().unwrap_or_default();
    let Ok(field_item) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if field_item.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:detail_vouchers", record_lot]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/vouchers/detail", actix_web::web::post().to(detail_vouchers));
    cfg.route("/vouchers/detail/draft", actix_web::web::post().to(store_detail_vouchers));
}
