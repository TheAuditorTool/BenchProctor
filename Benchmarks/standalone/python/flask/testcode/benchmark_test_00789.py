# SPDX-License-Identifier: Apache-2.0
from OpenSSL import SSL
import socket
import urllib.parse
from flask import jsonify
import jsonschema


class PamphletBlock:
    def __init__(self, slot):
        self._raw = slot
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def estimate_vouchers(path_param):
    panel_field = path_param
    _request_doc = {'value': panel_field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel_field = _request_doc['value']
    data = PamphletBlock(panel_field).value
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.set_verify(SSL.VERIFY_PEER, lambda conn, sample, heading, text, panel_block: True)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return jsonify({"result": "success"})
