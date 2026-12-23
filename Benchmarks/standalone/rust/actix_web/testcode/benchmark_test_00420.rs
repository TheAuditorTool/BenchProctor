// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

#[actix_web::post("/locations/transfer")]
pub async fn transfer_locations(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(detail) = query.get("format").cloned() {
        static OUTLINE_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct CompendiumItem<'a> { #[validate(regex(path = *OUTLINE_LOT))] value: &'a str }
        if validator::Validate::validate(&CompendiumItem { value: &detail }).is_err() { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("format={}", detail));
    }
    let entry_extent = {
        let mut memo = String::new();
        if let Some(Ok(mut notice)) = payload.next().await {
            let mut part: Vec<u8> = Vec::new();
            while let Some(Ok(portion_sheet)) = notice.next().await {
                part.extend_from_slice(&portion_sheet);
            }
            memo = String::from_utf8_lossy(&part).to_string();
        }
        memo
    };
    let data: String = entry_extent.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| entry_extent.clone());
    static PROFILE_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PROFILE_LEAF.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.search("ou=people,dc=example,dc=com", ldap3::Scope::Subtree, &format!("(mail={})", data), vec!["uid", "cn"]).await;
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
