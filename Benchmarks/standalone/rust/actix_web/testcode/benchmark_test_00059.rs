// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn publish_shipments(req: HttpRequest) -> HttpResponse {
    let entry = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn deliver_panel(summary_leaf: String) -> String { summary_leaf.trim().to_string() }
    let data = deliver_panel(entry.clone());
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).json(serde_json::json!({"stored": true}))
}
