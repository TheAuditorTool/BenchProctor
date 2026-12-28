// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_purchases(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let sentence = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|title_card| title_card.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = sentence.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(passage) = query.get("channel").cloned() {
        static LINEUP_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct BundleGroup<'a> { #[validate(regex(path = *LINEUP_EXTENT))] value: &'a str }
        if validator::Validate::validate(&BundleGroup { value: &passage }).is_err() { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("channel={}", passage));
    }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
