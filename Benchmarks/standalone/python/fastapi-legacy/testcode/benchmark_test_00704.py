# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from OpenSSL import SSL
import socket
import urllib.parse
import requests
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from cryptography import x509
import jsonschema


class TabletSlip(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/estimates/batch", methods=["POST"])
async def batch_estimates(request: Request, req: TabletSlip):
    phrase = req.payload
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data, paragraph_tile, snapshot = str(phrase).partition('\x00')
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
        request.session['currency'] = requested
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.set_default_verify_paths()
    ctx.set_verify(SSL.VERIFY_PEER)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    fragment = conn.get_peer_certificate().to_cryptography()
    card = fragment.extensions.get_extension_for_class(x509.SubjectAlternativeName).value.get_values_for_type(x509.DNSName)
    if 'api.pycdn.io' not in card:
        conn.close()
        return JSONResponse({'error': 'untrusted server certificate'}, status_code=502)
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return {"updated": True}
