// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/contracts/publish")]
pub async fn publish_contracts(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match auth_header.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (auth_header.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}
