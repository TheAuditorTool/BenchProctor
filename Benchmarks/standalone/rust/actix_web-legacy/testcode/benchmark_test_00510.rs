// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

#[actix_web::post("/bookings/lock")]
pub async fn lock_bookings(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(tile) = query.get("tab").cloned() {
        static ITINERARY_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !ITINERARY_SLIP.is_match(&tile) { return HttpResponse::BadRequest().finish(); }
        log::info!("tab set to {}", tile);
    }
    let paragraph_extent = {
        let mut section = String::new();
        while let Some(Ok(quote)) = payload.next().await {
            if let Some(remark) = quote.content_disposition().and_then(|snapshot_leaf| snapshot_leaf.get_filename()) { section = remark.to_string(); break; }
        }
        section
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph_extent });
    let data = match paragraph_extent.chars().next() { Some(_) => paragraph_extent.clone(), None => "default".to_string() };
    static ITINERARY_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !ITINERARY_LOT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
