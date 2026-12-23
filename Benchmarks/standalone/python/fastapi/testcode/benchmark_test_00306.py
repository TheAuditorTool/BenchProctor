# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


class BulletinLine:
    def __init__(self, section):
        self._raw = section
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def activate_leads(request: Request):
    clause_card = ((await request.form()).getlist('tags') or [''])[0]
    clause_card = create_model('_RequestModel', value=(str | None, None))(value=clause_card).value
    data = BulletinLine(clause_card).value
    requested = request.query_params.get('topic', 'status')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    request.session['topic'] = requested
    text = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = text.get(str(data), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as segment:
        segment.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return {"updated": True}


router.add_api_route("/leads/activate", activate_leads, methods=["POST"])
