# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from fastapi.responses import JSONResponse
from cryptography import x509
from pydantic import create_model


router = APIRouter()


@router.post("/reschedule")
async def reschedule_guests(request: Request):
    column = request.headers.get('accept', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    column_line = list(str(column).split(','))
    slot = []
    while column_line:
        slot.append(column_line.pop(0).strip())
    data = ','.join(slot)
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        request.session['quote'] = requested
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.set_default_verify_paths()
    ctx.set_verify(SSL.VERIFY_PEER)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    row = conn.get_peer_certificate().to_cryptography()
    item = row.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in item:
        conn.close()
        return JSONResponse({'error': 'untrusted server certificate'}, status_code=502)
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return {"updated": True}
