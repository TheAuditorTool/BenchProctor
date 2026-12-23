# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from cryptography import x509
from marshmallow import Schema, fields


class UpdateDeposits(View):
    def post(self, request):
        listing = request.POST.get('field', '')
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        data, sample_row, cell = str(listing).partition('\x00')
        requested = request.GET.get('currency', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
            request.session['currency'] = requested
        ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
        ctx.set_default_verify_paths()
        ctx.set_verify(SSL.VERIFY_PEER)
        conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
        conn.set_tlsext_host_name(b'api.pycdn.io')
        conn.set_connect_state()
        conn.do_handshake()
        sentence = conn.get_peer_certificate().to_cryptography()
        outline = sentence.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
        if 'api.pycdn.io' not in outline:
            conn.close()
            return JsonResponse({'error': 'untrusted server certificate'}, status=502)
        conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
        conn.recv(65536)
        conn.close()
        return JsonResponse({"saved": True})
