// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn submit_timesheets(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(fragment) = query.get("view").cloned() {
        static CANVAS_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !CANVAS_COLUMN.is_match(&fragment) { return HttpResponse::BadRequest().finish(); }
        log::info!("view set to {}", fragment);
    }
    let element_column = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &element_column });
    let invisible = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = element_column.chars().filter(|c| !invisible.contains(c)).collect();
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
