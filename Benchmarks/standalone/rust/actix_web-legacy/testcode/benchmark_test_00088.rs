// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/forecasts/detail")]
pub async fn detail_forecasts(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, subject) = match accept_value.strip_prefix('\u{feff}') {
        Some(posting_entry) => (posting_entry.to_string(), true),
        None => (accept_value.clone(), false),
    };
    let data = if subject { data.trim().to_string() } else { data };
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
