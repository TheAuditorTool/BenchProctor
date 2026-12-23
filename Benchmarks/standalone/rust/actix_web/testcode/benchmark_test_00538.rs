// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn rank_rentals(req: HttpRequest) -> HttpResponse {
    let item = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let data = item.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    static CATALOG_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct CompendiumLot<'a> { #[validate(regex(path = *CATALOG_PIECE))] value: &'a str }
    if validator::Validate::validate(&CompendiumLot { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.search("ou=people,dc=example,dc=com", ldap3::Scope::Subtree, &format!("(mail={})", data), vec!["uid", "cn"]).await;
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
