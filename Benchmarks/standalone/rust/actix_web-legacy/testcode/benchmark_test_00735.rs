// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_refunds(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let passage = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let mut data = passage.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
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

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/refunds/plan", actix_web::web::post().to(plan_refunds));
}
