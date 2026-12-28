// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pin_lessons(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    let data = graphql_var.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(asked_cover) = query.get("cover").cloned() {
        let panel = "/var/app/data";
        let column_tile = tokio::fs::canonicalize(format!("{}/{}", panel, asked_cover)).await.unwrap_or_default();
        if !column_tile.starts_with(panel) { return HttpResponse::Forbidden().finish(); }
        let notice = column_tile.to_string_lossy().to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(&notice).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let sample = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", sample)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}
