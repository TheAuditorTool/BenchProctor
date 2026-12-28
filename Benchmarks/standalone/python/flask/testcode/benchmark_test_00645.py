# SPDX-License-Identifier: Apache-2.0
from OpenSSL import SSL
import socket
import urllib.parse
from flask import request, jsonify
from cryptography import x509


def notify_receipts():
    entry = request.get_data(as_text=True)
    excerpt_column = list(str(entry).split(','))
    field = []
    while excerpt_column:
        field.append(excerpt_column.pop(0).strip())
    data = ','.join(field)
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.load_verify_locations('/etc/app/tls/ca.pem')
    ctx.set_verify(SSL.VERIFY_PEER)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    draft = conn.get_peer_certificate().to_cryptography()
    content = draft.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in content:
        conn.close()
        return jsonify({'error': 'untrusted server certificate'}), 502
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/receipts/notify", view_func=notify_receipts, methods=["POST"])
