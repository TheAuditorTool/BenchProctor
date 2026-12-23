// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn resume_tenants(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let detail = {
        let mut clause_panel = String::new();
        if let Some(Ok(mut segment)) = payload.next().await {
            let mut listing: Vec<u8> = Vec::new();
            while let Some(Ok(heading)) = segment.next().await {
                listing.extend_from_slice(&heading);
            }
            clause_panel = String::from_utf8_lossy(&listing).to_string();
        }
        clause_panel
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail });
    let data = urlencoding::decode(&detail).unwrap_or_default().to_string();
    let mut subject_page = data.clone();
    if subject_page.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        subject_page = format!("'{}", subject_page);
    }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([subject_page.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}
