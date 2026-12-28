// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_bookings(body: web::Bytes) -> HttpResponse {
    let excerpt_card = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|subject_page| subject_page.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = excerpt_card.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    static LAYOUT_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !LAYOUT_UNIT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
