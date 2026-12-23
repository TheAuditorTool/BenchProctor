// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn review_timesheets(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(entry) = query.get("sort").cloned() {
        static CANVAS_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CANVAS_LEAF.is_match(&entry) { return HttpResponse::BadRequest().finish(); }
        log::info!("sort set to {}", entry);
    }
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let heading_line = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = graphql_var.chars().filter(|c| !heading_line.contains(c)).collect();
    static PATTERN_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct LedgerField<'a> { #[validate(regex(path = *PATTERN_PAGE))] value: &'a str }
    if validator::Validate::validate(&LedgerField { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let (Some(service_dn), Some(service_password)) = (std::env::var("LDAP_BIND_DN").ok().filter(|v| !v.is_empty()), std::fs::read_to_string("/run/secrets/ldap_bind_password").ok().filter(|v| !v.is_empty())) else {
        return HttpResponse::InternalServerError().finish();
    };
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        if _ldap.simple_bind(&service_dn, &service_password).await.and_then(|bound| bound.success()).is_ok() {
            let _ = _ldap.modify(&format!("uid={},ou=people,dc=example,dc=com", data), vec![ldap3::Mod::Replace("employeeType", std::collections::HashSet::from(["suspended"]))]).await;
        }
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
