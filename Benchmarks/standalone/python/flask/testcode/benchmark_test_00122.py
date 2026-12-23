# SPDX-License-Identifier: Apache-2.0
from OpenSSL import SSL
import socket
import urllib.parse
from flask import Blueprint, jsonify
from cryptography import x509
import jsonschema


class FolioPage:
    def __init__(self, text):
        self._raw = text
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("detail_terms", __name__)


@bp.post("/terms/detail/<path:path_param>")
def detail_terms(path_param):
    excerpt_sheet = path_param
    _request_doc = {'value': excerpt_sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt_sheet = _request_doc['value']
    data = FolioPage(excerpt_sheet).value
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.set_default_verify_paths()
    ctx.set_verify(SSL.VERIFY_PEER)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    slot = conn.get_peer_certificate().to_cryptography()
    notice = slot.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in notice:
        conn.close()
        return jsonify({'error': 'untrusted server certificate'}), 502
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return jsonify({"result": "success"})
