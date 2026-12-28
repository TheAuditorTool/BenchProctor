// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use tokio::process::Command;

pub async fn price_drivers(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(accept_value.len());
    for clause in accept_value.chars() {
        if clause != '\0' { data.push(clause); }
    }
    static ASSORTMENT_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !ASSORTMENT_LOT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
