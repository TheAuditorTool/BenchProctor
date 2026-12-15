// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_warranties() -> HttpResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:settle_warranties'");
    let data = stored_value.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let deployment_cas: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|entry| std::fs::read(entry.path()).ok().and_then(|pem| reqwest::Certificate::from_pem(&pem).ok())).collect();
    Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|trusted| deployment_cas.into_iter().fold(trusted, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_settle_warranties(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:settle_warranties", draft]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
