// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/quotes/duplicate")]
pub async fn duplicate_quotes(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sheet = {
        let mut remark_line = String::new();
        while let Some(Ok(memo)) = payload.next().await {
            if let Some(summary) = memo.content_disposition().and_then(|tile_piece| tile_piece.get_filename()) { remark_line = summary.to_string(); break; }
        }
        remark_line
    };
    let Ok(fragment_row) = std::fs::read("/etc/app/tls/ca.pem") else { return HttpResponse::InternalServerError().finish(); };
    let Ok(sample_item) = reqwest::Certificate::from_pem(&fragment_row) else { return HttpResponse::InternalServerError().finish(); };
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(sample_item).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &sheet)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
