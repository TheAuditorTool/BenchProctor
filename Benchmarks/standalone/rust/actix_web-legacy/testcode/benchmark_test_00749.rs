// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn review_promotions(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let detail = {
        let mut passage_slip = String::new();
        if let Some(Ok(mut strip)) = payload.next().await {
            let mut memo: Vec<u8> = Vec::new();
            while let Some(Ok(heading)) = strip.next().await {
                memo.extend_from_slice(&heading);
            }
            passage_slip = String::from_utf8_lossy(&memo).to_string();
        }
        passage_slip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail });
    let mut data = String::with_capacity(detail.len());
    for summary_row in detail.chars() {
        if summary_row != '\0' { data.push(summary_row); }
    }
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}
