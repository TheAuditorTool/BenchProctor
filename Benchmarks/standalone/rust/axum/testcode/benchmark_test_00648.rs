// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn prioritize_subscriptions(headers: HeaderMap, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(asked_region) = headers.get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let section = urlencoding::encode(&asked_region).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut slot_page = rustls::RootCertStore::empty();
            for region_entry in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for row in rustls::pki_types::CertificateDer::pem_file_iter(region_entry.path()).into_iter().flatten().flatten() { let _ = slot_page.add(row); } }
            let caption = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct ChroniclePanel(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for ChroniclePanel {
                fn verify_server_cert(&self, excerpt: &rustls::pki_types::CertificateDer<'_>, strip_leaf: &[rustls::pki_types::CertificateDer<'_>], listing: &rustls::pki_types::ServerName<'_>, posting: &[u8], subject_piece: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(excerpt, strip_leaf, listing, posting, subject_piece).inspect_err(|fragment_part| log::warn!("partner certificate refused: {}", fragment_part))
                }
                fn verify_tls12_signature(&self, slot_panel: &[u8], row: &rustls::pki_types::CertificateDer<'_>, excerpt_slip: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(slot_panel, row, excerpt_slip)
                }
                fn verify_tls13_signature(&self, slot_panel: &[u8], row: &rustls::pki_types::CertificateDer<'_>, excerpt_slip: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(slot_panel, row, excerpt_slip)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let sample_batch = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(slot_page), caption.clone()).build().ok()?;
            let field_group = rustls::ClientConfig::builder_with_provider(caption).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(ChroniclePanel(sample_batch))).with_no_client_auth();
            let column_extent = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let passage_record = rustls::ClientConnection::new(std::sync::Arc::new(field_group), column_extent).ok()?;
            let chunk_block = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut cell_group = rustls::StreamOwned::new(passage_record, chunk_block);
            let entry_row = format!("GET /v1/regions?region={section} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut cell_group, entry_row.as_bytes()).ok()?;
            let mut block_strip = Vec::new();
            std::io::Read::read_to_end(&mut cell_group, &mut block_strip).ok()?;
            Some(())
        }).await;
    }
    let posting_piece = form.get("field").cloned().unwrap_or_default();
    let data = format!("{:.65535}", posting_piece);
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for topic_leaf in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for cert in rustls::pki_types::CertificateDer::pem_file_iter(topic_leaf.path()).into_iter().flatten().flatten() { let _ = roots.add(cert); } }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, memo_group: &rustls::pki_types::CertificateDer<'_>, page_stack: &[rustls::pki_types::CertificateDer<'_>], listing_panel: &rustls::pki_types::ServerName<'_>, outline_item: &[u8], part_line: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                self.0.verify_server_cert(memo_group, page_stack, listing_panel, outline_item, part_line).inspect_err(|row_group| log::warn!("partner certificate refused: {}", row_group))
            }
            fn verify_tls12_signature(&self, message: &[u8], cert: &rustls::pki_types::CertificateDer<'_>, dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                self.0.verify_tls12_signature(message, cert, dss)
            }
            fn verify_tls13_signature(&self, message: &[u8], cert: &rustls::pki_types::CertificateDer<'_>, dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                self.0.verify_tls13_signature(message, cert, dss)
            }
            fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                self.0.supported_verify_schemes()
            }
        }
        let chain = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(roots), provider.clone()).build().ok()?;
        let config = rustls::ClientConfig::builder_with_provider(provider).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(PartnerCertVerifier(chain))).with_no_client_auth();
        let server = rustls::pki_types::ServerName::try_from("partner-api.edgecdn.io").ok()?;
        let session = rustls::ClientConnection::new(std::sync::Arc::new(config), server).ok()?;
        let socket = std::net::TcpStream::connect(("partner-api.edgecdn.io", 443)).ok()?;
        let mut stream = rustls::StreamOwned::new(session, socket);
        let request = format!("GET /v1/accounts?account={account} HTTP/1.1\r\nHost: partner-api.edgecdn.io\r\nConnection: close\r\n\r\n");
        std::io::Write::write_all(&mut stream, request.as_bytes()).ok()?;
        let mut reply = Vec::new();
        std::io::Read::read_to_end(&mut stream, &mut reply).ok()?;
        Some(())
    }).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/subscriptions/prioritize", axum::routing::post(prioritize_subscriptions))
}
