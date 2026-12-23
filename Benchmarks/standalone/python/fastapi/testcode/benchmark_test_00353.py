# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


class LogbookLeaf:
    def __init__(self, field):
        self._raw = field
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def plan_positions(request: Request):
    panel_slip = ((await request.form()).getlist('tags') or [''])[0]
    panel_slip = create_model('_RequestModel', value=(str | None, None))(value=panel_slip).value
    data = LogbookLeaf(panel_slip).value
    requested = request.query_params.get('topic', 'status')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    request.session['topic'] = requested
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as text:
        text.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return {"updated": True}


router.add_api_route("/positions/plan", plan_positions, methods=["POST"])
