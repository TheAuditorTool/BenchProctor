// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn update_loans(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(quote) = query.get("tab").cloned() {
        static CANVAS_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !CANVAS_SLIP.is_match(&quote) { return HttpResponse::BadRequest().finish(); }
        log::info!("tab set to {}", quote);
    }
    let segment_stack = {
        let mut remark = String::new();
        while let Some(Ok(section)) = payload.next().await {
            if let Some(fragment) = section.content_disposition().and_then(|chunk_strip| chunk_strip.get_filename()) { remark = fragment.to_string(); break; }
        }
        remark
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment_stack });
    let data = match segment_stack.chars().next() { Some(_) => segment_stack.clone(), None => "default".to_string() };
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
