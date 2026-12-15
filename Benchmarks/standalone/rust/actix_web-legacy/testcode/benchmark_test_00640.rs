// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/parcels/archive")]
pub async fn archive_parcels(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(form: FormData) -> String { if form.received_bytes > 1_048_576 { String::new() } else { form.payload } }
    let data = accepted(FormData { received_bytes: auth_header.len(), payload: auth_header.clone() });
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    return HttpResponse::Ok().content_type("application/octet-stream").body(report);
}
