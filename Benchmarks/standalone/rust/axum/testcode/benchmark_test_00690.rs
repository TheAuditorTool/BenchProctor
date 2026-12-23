// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_returns(headers: HeaderMap) -> impl IntoResponse {
    let remark = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct FolioStack { payload: String, received_bytes: usize }
    fn adapt_column(panel_record: FolioStack) -> String { if panel_record.received_bytes > 1_048_576 { String::new() } else { panel_record.payload } }
    let data = adapt_column(FolioStack { received_bytes: remark.len(), payload: remark.clone() });
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(locale_session_cookie) = cookie::Cookie::parse(format!("locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(session_cookie) = cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, locale_session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/returns/list", axum::routing::post(list_returns))
}
