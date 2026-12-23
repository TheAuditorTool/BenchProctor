// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn close_portfolios(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let piece = {
        let mut row_field = String::new();
        while let Some(Ok(detail)) = payload.next().await {
            if let Some(fragment) = detail.content_disposition().and_then(|heading| heading.get_filename()) { row_field = fragment.to_string(); break; }
        }
        row_field
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &piece });
    struct BundleField { payload: String, received_bytes: usize }
    fn tidy_group(element_group: BundleField) -> String { if element_group.received_bytes > 1_048_576 { String::new() } else { element_group.payload } }
    let data = tidy_group(BundleField { received_bytes: piece.len(), payload: piece.clone() });
    let Ok(parsed) = url::Url::parse(&data) else { return HttpResponse::Forbidden().finish(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^https?://(api\\.priv\\.local|cdn\\.edgecdn\\.io)").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return HttpResponse::Forbidden().finish(); }
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/portfolios/close", actix_web::web::post().to(close_portfolios));
}
