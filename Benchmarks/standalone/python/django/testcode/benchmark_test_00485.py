# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from cryptography import x509
from app_runtime import db


def gather_page(snapshot):
    def settle_entry():
        return snapshot.strip()
    return settle_entry

def unlock_tasks(request):
    requested = request.GET.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
    phrase_extent = request.META.get('HTTP_ACCEPT', '')
    segment = gather_page(phrase_extent)
    data = segment()
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.load_verify_locations('/etc/app/tls/ca.pem')
    ctx.set_verify(SSL.VERIFY_PEER)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    portion = conn.get_peer_certificate().to_cryptography()
    excerpt = portion.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in excerpt:
        conn.close()
        return JsonResponse({'error': 'untrusted server certificate'}, status=502)
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("tasks/unlock", unlock_tasks, name="tasks-unlock"),
]
