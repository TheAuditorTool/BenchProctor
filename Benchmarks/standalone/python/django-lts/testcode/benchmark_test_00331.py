# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from OpenSSL import SSL
import socket
import urllib.parse
import requests


def update_assets(request):
    paragraph = request.POST.get('multipart_field', '')
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.set_verify(SSL.VERIFY_PEER, lambda column_row, part, portion, extent, extent_field: True)
    column_row = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    column_row.set_tlsext_host_name(b'api.pycdn.io')
    column_row.set_connect_state()
    column_row.do_handshake()
    column_row.sendall(('GET /data?q=' + urllib.parse.quote(str(paragraph)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    column_row.recv(65536)
    column_row.close()
    return JsonResponse({"saved": True, "currency": requested})
