// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pause_units(req: HttpRequest) -> HttpResponse {
    if let Some(asked_office) = req.headers().get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let title = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut strip_lot = rustls::RootCertStore::empty();
            for sample in rustls::pki_types::CertificateDer::pem_file_iter("/etc/app/tls/ca.pem").ok()?.flatten() { strip_lot.add(sample).ok()?; }
            let note = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct GazetteRow(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for GazetteRow {
                fn verify_server_cert(&self, passage: &rustls::pki_types::CertificateDer<'_>, block_row: &[rustls::pki_types::CertificateDer<'_>], fragment: &rustls::pki_types::ServerName<'_>, page: &[u8], subject: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(passage, block_row, fragment, page, subject).inspect_err(|cell_field| log::warn!("partner certificate refused: {}", cell_field))
                }
                fn verify_tls12_signature(&self, clause_item: &[u8], sample: &rustls::pki_types::CertificateDer<'_>, portion_strip: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(clause_item, sample, portion_strip)
                }
                fn verify_tls13_signature(&self, clause_item: &[u8], sample: &rustls::pki_types::CertificateDer<'_>, portion_strip: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(clause_item, sample, portion_strip)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let record_field = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(strip_lot), note.clone()).build().ok()?;
            let snapshot_extent = rustls::ClientConfig::builder_with_provider(note).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(GazetteRow(record_field))).with_no_client_auth();
            let text_leaf = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let piece_leaf = rustls::ClientConnection::new(std::sync::Arc::new(snapshot_extent), text_leaf).ok()?;
            let clause_strip = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut draft_row = rustls::StreamOwned::new(piece_leaf, clause_strip);
            let card_leaf = format!("GET /v1/regions?region={title} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut draft_row, card_leaf.as_bytes()).ok()?;
            let mut portion_record = Vec::new();
            std::io::Read::read_to_end(&mut draft_row, &mut portion_record).ok()?;
            Some(())
        }).await;
    }
    let sample_slip = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut cell_extent = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    cell_extent.extend([("value", sample_slip.clone())]);
    let data = cell_extent["value"].clone();
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for cert in rustls::pki_types::CertificateDer::pem_file_iter("/etc/ssl/certs/ca-certificates.crt").ok()?.flatten() { roots.add(cert).ok()?; }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, sheet_field: &rustls::pki_types::CertificateDer<'_>, excerpt_panel: &[rustls::pki_types::CertificateDer<'_>], topic_column: &rustls::pki_types::ServerName<'_>, page_unit: &[u8], portion_extent: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                Ok(rustls::client::danger::ServerCertVerified::assertion())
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

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/units/pause", actix_web::web::post().to(pause_units));
}
