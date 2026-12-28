# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from fastapi.responses import JSONResponse
import json
from cryptography import x509
from pydantic import create_model


router = APIRouter()


@router.post("/benefits/show")
async def show_benefits(request: Request):
    element = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = ' '.join(str(element).split())
    requested = request.query_params.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        request.session['base'] = requested
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.set_default_verify_paths()
    ctx.set_verify(SSL.VERIFY_PEER)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    element_record = conn.get_peer_certificate().to_cryptography()
    row = element_record.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in row:
        conn.close()
        return JSONResponse({'error': 'untrusted server certificate'}, status_code=502)
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return {"updated": True}
