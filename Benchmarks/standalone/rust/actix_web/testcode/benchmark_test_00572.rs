// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn list_bids(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let summary = {
        let mut clause_unit = String::new();
        if let Some(Ok(mut snapshot)) = payload.next().await {
            let mut piece: Vec<u8> = Vec::new();
            while let Some(Ok(page)) = snapshot.next().await {
                piece.extend_from_slice(&page);
            }
            clause_unit = String::from_utf8_lossy(&piece).to_string();
        }
        clause_unit
    };
    let data: String = summary.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| summary.clone());
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let detail_entry = actix_web::cookie::Cookie::build("__Secure-timezone", asked_timezone.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(detail_entry).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/bids/list", actix_web::web::post().to(list_bids));
}
