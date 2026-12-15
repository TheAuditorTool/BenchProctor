// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/warranties/settle")]
pub async fn settle_warranties() -> HttpResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:settle_warranties'");
    let data = match stored_value.chars().next() { Some(_) => stored_value.clone(), None => "default".to_string() };
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let order_total: u32 = quantities.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/warranties/settle/draft")]
pub async fn store_settle_warranties(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:settle_warranties", draft]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
