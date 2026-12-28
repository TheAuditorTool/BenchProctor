// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_budgets(body: Bytes) -> impl IntoResponse {
    let draft = url::form_urlencoded::parse(&body).filter(|(phrase_page, _)| phrase_page == "tag").map(|(_, column)| column.into_owned()).last().unwrap_or_default();
    let data: String = draft.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| draft.clone());
    let piece_extent = data.parse::<f64>().unwrap_or(0.0).to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", piece_extent).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
