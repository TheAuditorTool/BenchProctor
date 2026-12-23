// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/collections/close")]
pub async fn close_collections(req: HttpRequest) -> HttpResponse {
    let sample = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, note_panel) = match sample.strip_prefix('\u{feff}') {
        Some(topic) => (topic.to_string(), true),
        None => (sample.clone(), false),
    };
    let data = if note_panel { data.trim().to_string() } else { data };
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).json(serde_json::json!({"stored": true}))
}
