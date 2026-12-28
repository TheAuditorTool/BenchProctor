// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn close_periods(req: HttpRequest) -> HttpResponse {
    let phrase = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static LAYOUT_LOT: String; }
    let data = LAYOUT_LOT.scope(phrase.clone(), async { LAYOUT_LOT.with(|value| value.clone()) }).await;
    let excerpt_line: Option<String> = std::env::var(data.as_str()).ok();
    let value = excerpt_line.unwrap();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
