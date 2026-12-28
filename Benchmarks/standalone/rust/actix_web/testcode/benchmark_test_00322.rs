// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn tally_orders(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let passage = {
        let mut draft_entry = String::new();
        if let Some(Ok(mut phrase)) = payload.next().await {
            let mut element: Vec<u8> = Vec::new();
            while let Some(Ok(page)) = phrase.next().await {
                element.extend_from_slice(&page);
            }
            draft_entry = String::from_utf8_lossy(&element).to_string();
        }
        draft_entry
    };
    let record_part = std::collections::HashMap::from([("value", passage.clone())]);
    let data = record_part.get("value").cloned().unwrap_or_default();
    static OUTLINE_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct GazetteBatch<'a> { #[validate(regex(path = *OUTLINE_STRIP))] value: &'a str }
    if validator::Validate::validate(&GazetteBatch { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
