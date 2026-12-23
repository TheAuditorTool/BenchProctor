// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn detail_facilities(req: HttpRequest) -> HttpResponse {
    let strip = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(item_sheet) = actix_web::cookie::Cookie::parse(format!("timezone={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&strip))) else { return HttpResponse::BadRequest().finish(); };
    let draft = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut topic = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    topic.extend([("value", draft.clone())]);
    let data = topic["value"].clone();
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(item_sheet).json(serde_json::json!({"stored": true}))
}
