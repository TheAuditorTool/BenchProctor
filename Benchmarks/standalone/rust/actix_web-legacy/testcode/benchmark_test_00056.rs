// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reserve_events(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let field = {
        let mut row_block = String::new();
        if let Some(Ok(mut strip)) = payload.next().await {
            let mut detail: Vec<u8> = Vec::new();
            while let Some(Ok(memo)) = strip.next().await {
                detail.extend_from_slice(&memo);
            }
            row_block = String::from_utf8_lossy(&detail).to_string();
        }
        row_block
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field });
    let mut data = String::with_capacity(field.len());
    for title_part in field.chars() {
        if title_part != '\0' { data.push(title_part); }
    }
    let mut segment = data.clone();
    if segment.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        segment = format!("'{}", segment);
    }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([segment.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/events/reserve", actix_web::web::post().to(reserve_events));
}
