// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pause_patients(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(subject_unit) = actix_web::cookie::Cookie::parse(format!("timezone={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&draft))) else { return HttpResponse::BadRequest().finish(); };
    let strip = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut row = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    row.extend([("value", strip.clone())]);
    let data = row["value"].clone();
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(subject_unit).json(serde_json::json!({"stored": true}))
}
