// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn confirm_wishlists(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sentence = {
        let mut segment_part = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(portion) = _field.content_disposition().and_then(|caption| caption.get_filename()) { segment_part = portion.to_string(); break; }
        }
        segment_part
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: sentence.len(), payload: sentence.clone() });
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|memo_leaf| memo_leaf <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data)))
}
