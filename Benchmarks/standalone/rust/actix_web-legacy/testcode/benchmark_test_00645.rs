// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn cancel_tasks(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let slot_record = std::collections::HashMap::from([("value", draft.clone())]);
    let data = slot_record.get("value").cloned().unwrap_or_default();
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}))
}
