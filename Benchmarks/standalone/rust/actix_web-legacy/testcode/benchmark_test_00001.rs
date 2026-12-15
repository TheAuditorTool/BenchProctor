// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn prioritize_shipments(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut _buf: Vec<u8> = Vec::new();
            while let Some(Ok(_chunk)) = _field.next().await {
                _buf.extend_from_slice(&_chunk);
            }
            _mv = String::from_utf8_lossy(&_buf).to_string();
        }
        _mv
    };
    let deployment_cas: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|entry| std::fs::read(entry.path()).ok().and_then(|pem| reqwest::Certificate::from_pem(&pem).ok())).collect();
    Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|trusted| deployment_cas.into_iter().fold(trusted, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &multipart_value)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
