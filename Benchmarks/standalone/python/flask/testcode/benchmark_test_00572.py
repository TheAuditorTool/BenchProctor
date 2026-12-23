# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from flask import request, jsonify
from flask import session


class ExtendTasks(MethodView):
    def post(self):
        summary = request.headers.get('User-Agent', '')
        column_record = {'value': summary}
        data = column_record.get('value', '')
        requested = request.args.get('currency', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
            session['currency'] = requested
        ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
        ctx.set_verify(SSL.VERIFY_PEER, lambda conn, text, slot, title, memo_lot: True)
        conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
        conn.set_tlsext_host_name(b'api.pycdn.io')
        conn.set_connect_state()
        conn.do_handshake()
        conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
        conn.recv(65536)
        conn.close()
        return jsonify({"result": "success"})
