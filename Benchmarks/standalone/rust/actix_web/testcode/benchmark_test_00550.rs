// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn rank_memberships(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    struct ScrollPage { payload: String, received_bytes: usize }
    fn arrange_page(piece: ScrollPage) -> String { if piece.received_bytes > 1_048_576 { String::new() } else { piece.payload } }
    let data = arrange_page(ScrollPage { received_bytes: origin_value.len(), payload: origin_value.clone() });
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data)))
}
