// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn unlock_leases(req: HttpRequest) -> HttpResponse {
    let sentence = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match sentence.chars().next() { Some(_) => sentence.clone(), None => "default".to_string() };
    static LINEUP_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct ScrollLeaf<'a> { #[validate(regex(path = *LINEUP_PIECE))] value: &'a str }
    if validator::Validate::validate(&ScrollLeaf { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
