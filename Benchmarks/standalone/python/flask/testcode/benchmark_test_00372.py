# SPDX-License-Identifier: Apache-2.0
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from flask import Blueprint, request, jsonify
from flask import session
from cryptography import x509


bp = Blueprint("reschedule_locations", __name__)


@bp.post("/reschedule", endpoint="locations_reschedule")
def reschedule_locations():
    paragraph = request.form.get('multipart_field', '')
    section_row = 'json' if str(paragraph).lstrip().startswith('{') else 'text'
    match section_row:
        case 'json':
            data = str(paragraph).strip()
        case _:
            data = str(paragraph)
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
        session['base'] = requested
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.set_default_verify_paths()
    ctx.set_verify(SSL.VERIFY_PEER)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    section = conn.get_peer_certificate().to_cryptography()
    content = section.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in content:
        conn.close()
        return jsonify({'error': 'untrusted server certificate'}), 502
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return jsonify({"result": "success"})
