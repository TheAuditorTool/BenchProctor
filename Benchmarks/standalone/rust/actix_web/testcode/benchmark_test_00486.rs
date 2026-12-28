// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn restore_units(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let chunk = {
        let mut sample_part = String::new();
        if let Some(Ok(mut element)) = payload.next().await {
            let mut phrase: Vec<u8> = Vec::new();
            while let Some(Ok(passage)) = element.next().await {
                phrase.extend_from_slice(&passage);
            }
            sample_part = String::from_utf8_lossy(&phrase).to_string();
        }
        sample_part
    };
    let row_field = std::collections::HashMap::from([("value", chunk.clone())]);
    let data = row_field.get("value").cloned().unwrap_or_default();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
