# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from OpenSSL import SSL
import socket
import urllib.parse
import requests
import jsonschema


router = APIRouter()


@router.api_route("/invoices/detail/{id:path}", methods=["POST"])
async def detail_invoices(request: Request, id: str):
    section = id
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    data = ','.join(map(str.strip, str(section).split(',')))
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    ctx = SSL.Context(SSL.TLS_CLIENT_METHOD)
    ctx.set_verify(SSL.VERIFY_PEER, lambda conn, snapshot_piece, field, content, segment: True)
    conn = SSL.Connection(ctx, socket.create_connection(('api.pycdn.io', 443), timeout=10))
    conn.set_tlsext_host_name(b'api.pycdn.io')
    conn.set_connect_state()
    conn.do_handshake()
    conn.sendall(('GET /data?q=' + urllib.parse.quote(str(data)) + ' HTTP/1.1\r\nHost: api.pycdn.io\r\nConnection: close\r\n\r\n').encode())
    conn.recv(65536)
    conn.close()
    return {"updated": True, "currency": requested}
