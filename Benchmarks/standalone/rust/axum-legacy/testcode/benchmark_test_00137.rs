// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_rentals(body: Bytes) -> impl IntoResponse {
    let draft = url::form_urlencoded::parse(&body).filter(|(panel_batch, _)| panel_batch == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = draft.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    ([("Refresh", format!("0; url={}", data))], Json(serde_json::json!({"status": "ok"}))).into_response()
}
