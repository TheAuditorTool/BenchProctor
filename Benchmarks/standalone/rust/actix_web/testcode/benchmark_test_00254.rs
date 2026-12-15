// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/periods/publish")]
pub async fn publish_periods(req: HttpRequest) -> HttpResponse {
    let host_value = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match host_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (host_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    return HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}));
}
