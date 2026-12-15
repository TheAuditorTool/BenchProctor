// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn publish_kits(req: HttpRequest) -> HttpResponse {
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match referer_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (referer_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    return HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data));
}
