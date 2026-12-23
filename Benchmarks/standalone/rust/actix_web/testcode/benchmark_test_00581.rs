// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn assign_accounts(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(notice) = query.get("format").cloned() {
        static PALETTE_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct BundleGroup<'a> { #[validate(regex(path = *PALETTE_UNIT))] value: &'a str }
        if validator::Validate::validate(&BundleGroup { value: &notice }).is_err() { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("format={}", notice));
    }
    let posting_unit = {
        let mut clause = String::new();
        if let Some(Ok(mut row)) = payload.next().await {
            let mut detail: Vec<u8> = Vec::new();
            while let Some(Ok(chunk_part)) = row.next().await {
                detail.extend_from_slice(&chunk_part);
            }
            clause = String::from_utf8_lossy(&detail).to_string();
        }
        clause
    };
    let data: String = posting_unit.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| posting_unit.clone());
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.search("ou=people,dc=example,dc=com", ldap3::Scope::Subtree, &format!("(mail={})", data), vec!["uid", "cn"]).await;
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
