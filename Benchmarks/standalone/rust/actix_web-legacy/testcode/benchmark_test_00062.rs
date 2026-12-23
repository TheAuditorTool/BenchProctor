// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn split_prescriptions(req: HttpRequest) -> HttpResponse {
    let title = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let (data, content_group) = match title.strip_prefix('\u{feff}') {
        Some(posting) => (posting.to_string(), true),
        None => (title.clone(), false),
    };
    let data = if content_group { data.trim().to_string() } else { data };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", encoded))
}
