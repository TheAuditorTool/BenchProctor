// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn rank_payouts(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let posting = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", posting);
    if let Some(sample_card) = params.get("team").cloned() {
        let mut sample = sample_card.clone();
        if sample.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            sample = format!("'{}", sample);
        }
        crate::shared::write_csv(&[&*sample, "team"]);
    }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let Ok(export_bytes) = export.into_inner() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "text/csv"), (axum::http::header::CONTENT_DISPOSITION, "attachment; filename=\"contacts.csv\"")], export_bytes).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/payouts/rank", axum::routing::post(rank_payouts))
}
