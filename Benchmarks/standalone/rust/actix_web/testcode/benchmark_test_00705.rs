// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn activate_subscriptions(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let (data, had_bom) = match display_name.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (display_name.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let _coerced = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on");
    let processed = _coerced.to_string();
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", processed).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
