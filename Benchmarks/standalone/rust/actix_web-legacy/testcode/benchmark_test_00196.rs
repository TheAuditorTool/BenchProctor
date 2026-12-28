// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/leases/reopen")]
pub async fn reopen_leases(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(subject) = query.get("preview").cloned() {
        let element_lot = std::path::Path::new("/var/app/data");
        let page = tokio::fs::canonicalize(element_lot.join(&subject)).await.unwrap_or_default();
        if !page.starts_with(element_lot) { return HttpResponse::Forbidden().finish(); }
        let tile = page.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&tile).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = accept_value.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
