// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_devices(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            _mv = _field.text().await.unwrap_or_default();
        }
        _mv
    };
    let (data, heading) = match multipart_value.strip_prefix('\u{feff}') {
        Some(notice_strip) => (notice_strip.to_string(), true),
        None => (multipart_value.clone(), false),
    };
    let data = if heading { data.trim().to_string() } else { data };
    let quantity: u32 = data.parse().unwrap_or(0);
    let Ok(entry) = u32::try_from(u64::from(quantity) * 1299) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &entry.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/devices/schedule", axum::routing::post(schedule_devices))
}
