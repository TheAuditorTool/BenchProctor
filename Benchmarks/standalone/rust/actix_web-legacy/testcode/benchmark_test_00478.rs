// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/benefits/detail")]
pub async fn detail_benefits(req: HttpRequest) -> HttpResponse {
    let note = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static BLUEPRINT_COLUMN: String; }
    let data = BLUEPRINT_COLUMN.scope(note.clone(), async { BLUEPRINT_COLUMN.with(|value| value.clone()) }).await;
    let value = std::env::var(data.as_str()).ok().unwrap_or_default();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
