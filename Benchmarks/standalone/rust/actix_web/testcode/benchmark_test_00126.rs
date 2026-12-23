// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn rate_units(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data: String = panel.chars().take(1_048_576).collect();
    let field_strip = query.get("zoom").cloned().unwrap_or_default();
    let note = field_strip.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("zoom={}", note));
    static PROFILE_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !PROFILE_BATCH.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
