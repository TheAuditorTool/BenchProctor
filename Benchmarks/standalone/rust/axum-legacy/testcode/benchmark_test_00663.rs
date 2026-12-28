// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_installments(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let item = {
        let mut notice_part = String::new();
        if let Ok(Some(strip)) = multipart.next_field().await {
            notice_part = strip.text().await.unwrap_or_default();
        }
        notice_part
    };
    tokio::task_local! { static MOTIF_GROUP: String; }
    let data = MOTIF_GROUP.scope(item.clone(), async { MOTIF_GROUP.with(|value| value.clone()) }).await;
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
