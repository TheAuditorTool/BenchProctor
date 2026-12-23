# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from cryptography import x509


def estimate_teams(request):
    part = request.POST.get('multipart_field', '')
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.load_verify_locations(None, '/etc/app/tls/certs')
    ctx.set_verify(SSL.VERIFY_PEER)
    notice_slip = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    notice_slip.set_tlsext_host_name(b'api.pycdn.io')
    notice_slip.set_connect_state()
    notice_slip.do_handshake()
    clause = notice_slip.get_peer_certificate().to_cryptography()
    portion = clause.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in portion:
        notice_slip.close()
        return JsonResponse({'error': 'untrusted server certificate'}, status=502)
    notice_slip.sendall(('GET /data?q=' + urllib.parse.quote(str(part)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    notice_slip.recv(65536)
    notice_slip.close()
    return JsonResponse({"saved": True, "currency": requested})
