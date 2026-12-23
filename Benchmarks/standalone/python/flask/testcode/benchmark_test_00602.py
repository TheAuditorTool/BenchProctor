# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from flask import request, jsonify
from cryptography import x509
import jsonschema


class DuplicateUnits(MethodView):
    def post(self, path_param):
        notice = path_param
        _request_doc = {'value': notice}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        notice = _request_doc['value']
        data = ','.join(map(str.strip, str(notice).split(',')))
        requested = request.args.get('currency', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
        ctx.load_verify_locations('/etc/app/tls/ca.pem')
        ctx.set_verify(SSL.VERIFY_PEER)
        conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
        conn.set_tlsext_host_name(b'api.pycdn.io')
        conn.set_connect_state()
        conn.do_handshake()
        block_field = conn.get_peer_certificate().to_cryptography()
        slot = block_field.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
        if 'api.pycdn.io' not in slot:
            conn.close()
            return jsonify({'error': 'untrusted server certificate'}), 502
        conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
        conn.recv(65536)
        conn.close()
        return jsonify({"result": "success", "currency": requested})
