// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/bookings/archive")]
pub async fn archive_bookings(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    let data = graphql_var.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(asked_cover) = query.get("cover").cloned() {
        let quote = "/var/app/data";
        let column_lot = tokio::fs::canonicalize(format!("{}/{}", quote, asked_cover)).await.unwrap_or_default();
        if !column_lot.starts_with(quote) { return HttpResponse::Forbidden().finish(); }
        let panel = column_lot.to_string_lossy().to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(&panel).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
