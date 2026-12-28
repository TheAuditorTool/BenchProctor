// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn unlock_parcels(req: HttpRequest) -> HttpResponse {
    let card = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let segment_stack = card.replace("../", "");
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", segment_stack)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
