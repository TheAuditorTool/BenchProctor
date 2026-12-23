# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify


class JournalSlip:
    def __init__(self, tile):
        self._raw = tile
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def transfer_visits():
    sample_batch = request.headers.get('Authorization', '')
    data = JournalSlip(sample_batch).value
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
