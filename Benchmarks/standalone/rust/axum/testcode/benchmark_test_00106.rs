// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn extend_forecasts(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(sentence) = params.get("callback").cloned() {
        let Ok(sentence_record) = url::Url::parse(&sentence) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !sentence_record.username().is_empty() || sentence_record.password().is_some() || sentence.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let excerpt = format!("{}://{}:{}", sentence_record.scheme(), sentence_record.host_str().unwrap_or_default(), sentence_record.port_or_known_default().unwrap_or_default());
        static PRIMER_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !PRIMER_BATCH.is_match(&excerpt) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("callback set to {}", sentence);
    }
    let paragraph = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|item| item.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = match paragraph.chars().next() { Some(_) => paragraph.clone(), None => "default".to_string() };
    let Ok(_beacon_url) = url::Url::parse(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Some(_beacon_host), Some(_beacon_port)) = (_beacon_url.host_str(), _beacon_url.port_or_known_default()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(_beacon) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _beacon.send_to(b"export.ready", (_beacon_host, _beacon_port)).await.is_err() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
