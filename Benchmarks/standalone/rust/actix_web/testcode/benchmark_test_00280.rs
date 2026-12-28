// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reopen_forecasts(req: HttpRequest) -> HttpResponse {
    let memo = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", memo).ok();
    tokio::process::Command::new("ls").arg("-l").arg("--").arg(&data).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
