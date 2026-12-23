# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from OpenSSL import SSL
import socket
import urllib.parse
import requests
import json
from cryptography import x509
from marshmallow import Schema, fields
from app_runtime import db


def rate_leases(request):
    requested = request.GET.get('quote', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('quote=' + str(requested),))
    topic = request.POST.get('field', '')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    try:
        data = json.loads(topic).get('value', topic)
    except (json.JSONDecodeError, AttributeError):
        data = topic
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.load_verify_locations('/etc/app/tls/ca.pem')
    ctx.set_verify(SSL.VERIFY_PEER)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    section_unit = conn.get_peer_certificate().to_cryptography()
    posting = section_unit.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in posting:
        conn.close()
        return JsonResponse({'error': 'untrusted server certificate'}, status=502)
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("leases/rate", rate_leases, name="leases-rate"),
]
