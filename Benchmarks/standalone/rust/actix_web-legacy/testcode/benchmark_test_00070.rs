// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn update_lots(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let memo = {
        let mut piece_group = String::new();
        if let Some(Ok(mut listing)) = payload.next().await {
            let mut heading: Vec<u8> = Vec::new();
            while let Some(Ok(strip)) = listing.next().await {
                heading.extend_from_slice(&strip);
            }
            piece_group = String::from_utf8_lossy(&heading).to_string();
        }
        piece_group
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    let data = urlencoding::decode(&memo).unwrap_or_default().to_string();
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/lots/update", actix_web::web::post().to(update_lots));
}
