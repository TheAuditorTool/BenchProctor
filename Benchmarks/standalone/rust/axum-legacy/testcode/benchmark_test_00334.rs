// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_assets(body: Bytes) -> impl IntoResponse {
    let fragment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|remark_sheet| remark_sheet.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let data: String = fragment.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| fragment.clone());
    let rows: u32 = data.parse().unwrap_or(0);
    let Some(quote) = u32::try_from(u64::from(rows) * 512).ok().filter(|piece| *piece <= 1 << 21) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let records: Vec<u8> = Vec::with_capacity(quote as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/assets/settle", axum::routing::post(settle_assets))
}
