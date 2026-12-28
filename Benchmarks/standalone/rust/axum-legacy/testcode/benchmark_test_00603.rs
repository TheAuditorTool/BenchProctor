// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pin_periods(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let content = {
        let mut field_tile = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(record) = _field.file_name() { field_tile = record.to_string(); break; }
        }
        field_tile
    };
    let panel: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|tile| std::fs::read(tile.path()).ok().and_then(|card_column| reqwest::Certificate::from_pem(&card_column).ok())).collect();
    Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|segment| panel.into_iter().fold(segment, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &content)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
