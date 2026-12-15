// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pin_dispatches(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = match cookie_value.chars().next() { Some(_) => cookie_value.clone(), None => "default".to_string() };
    return HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data));
}
