// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_memberships(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct TabletRow { value: String }
    let TabletRow { value: data } = TabletRow { value: item.clone() };
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(order_total) = quantities.iter().try_fold(0u32, |piece_field, posting| piece_field.checked_add(*posting)) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/memberships/activate", axum::routing::post(activate_memberships))
}
