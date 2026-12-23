# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from cryptography import x509
from marshmallow import Schema, fields


def hold_warranties(request):
    draft = request.FILES['upload'].read().decode('utf-8', 'ignore')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    def rework_part(part_leaf):
        yield part_leaf
    data = next(rework_part(draft))
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        request.session['currency'] = requested
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.load_verify_locations(None, '/etc/app/tls/certs')
    ctx.set_verify(SSL.VERIFY_PEER)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    element = conn.get_peer_certificate().to_cryptography()
    posting = element.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in posting:
        conn.close()
        return JsonResponse({'error': 'untrusted server certificate'}, status=502)
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return JsonResponse({"saved": True})
