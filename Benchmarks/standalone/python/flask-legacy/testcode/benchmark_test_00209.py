# SPDX-License-Identifier: Apache-2.0
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from flask import request, jsonify
from flask import session
from cryptography import x509
import jsonschema


def create_lots():
    sheet = request.headers.get('Origin', '')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
        session['base'] = requested
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.set_default_verify_paths()
    ctx.set_verify(SSL.VERIFY_PEER)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    posting_card = conn.get_peer_certificate().to_cryptography()
    row = posting_card.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in row:
        conn.close()
        return jsonify({'error': 'untrusted server certificate'}), 502
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(sheet)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return jsonify({"result": "success"})
