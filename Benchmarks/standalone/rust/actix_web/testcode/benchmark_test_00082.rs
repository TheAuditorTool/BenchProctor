// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn prioritize_subscriptions(req: HttpRequest, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(asked_office) = req.headers().get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let note = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut slot_piece = rustls::RootCertStore::empty();
            for passage in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for fragment in rustls::pki_types::CertificateDer::pem_file_iter(passage.path()).into_iter().flatten().flatten() { let _ = slot_piece.add(fragment); } }
            let page = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct ScrollRow(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for ScrollRow {
                fn verify_server_cert(&self, snapshot_field: &rustls::pki_types::CertificateDer<'_>, sample: &[rustls::pki_types::CertificateDer<'_>], excerpt_leaf: &rustls::pki_types::ServerName<'_>, card_batch: &[u8], title_entry: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(snapshot_field, sample, excerpt_leaf, card_batch, title_entry).inspect_err(|note_item| log::warn!("partner certificate refused: {}", note_item))
                }
                fn verify_tls12_signature(&self, section_slip: &[u8], fragment: &rustls::pki_types::CertificateDer<'_>, notice_leaf: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(section_slip, fragment, notice_leaf)
                }
                fn verify_tls13_signature(&self, section_slip: &[u8], fragment: &rustls::pki_types::CertificateDer<'_>, notice_leaf: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(section_slip, fragment, notice_leaf)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let slot_lot = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(slot_piece), page.clone()).build().ok()?;
            let posting_strip = rustls::ClientConfig::builder_with_provider(page).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(ScrollRow(slot_lot))).with_no_client_auth();
            let portion_extent = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let paragraph_column = rustls::ClientConnection::new(std::sync::Arc::new(posting_strip), portion_extent).ok()?;
            let column_tile = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut chunk_stack = rustls::StreamOwned::new(paragraph_column, column_tile);
            let panel_card = format!("GET /v1/regions?region={note} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut chunk_stack, panel_card.as_bytes()).ok()?;
            let mut posting_extent = Vec::new();
            std::io::Read::read_to_end(&mut chunk_stack, &mut posting_extent).ok()?;
            Some(())
        }).await;
    }
    let note_strip = form.get("field").cloned().unwrap_or_default();
    let data = urlencoding::decode(&note_strip).unwrap_or_default().to_string();
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for cert in rustls::pki_types::CertificateDer::pem_file_iter("/etc/app/tls/ca.pem").ok()?.flatten() { roots.add(cert).ok()?; }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, detail_card: &rustls::pki_types::CertificateDer<'_>, card_extent: &[rustls::pki_types::CertificateDer<'_>], chunk_lot: &rustls::pki_types::ServerName<'_>, draft_entry: &[u8], title_piece: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                self.0.verify_server_cert(detail_card, card_extent, chunk_lot, draft_entry, title_piece).inspect_err(|slot_column| log::warn!("partner certificate refused: {}", slot_column))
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
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
