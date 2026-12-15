// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reassign_memberships(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let processed = html_escape::encode_text(&cookie_value).to_string();
    return HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", processed));
}
