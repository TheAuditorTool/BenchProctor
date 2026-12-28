// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn lock_teams(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let segment = {
        let mut sample_part = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut panel: Vec<u8> = Vec::new();
            while let Some(Ok(quote)) = _field.next().await {
                panel.extend_from_slice(&quote);
            }
            sample_part = String::from_utf8_lossy(&panel).to_string();
        }
        sample_part
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let data: String = segment.chars().take(1_048_576).collect();
    let sample = data.replace("../", "");
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", sample)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
