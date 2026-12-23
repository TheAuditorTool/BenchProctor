# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from flask import make_response
from flask import request, jsonify
import jsonschema


class TallyChannels(MethodView):
    def post(self):
        segment = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': segment}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        segment = _request_doc['value']
        tile_leaf = []
        for block in str(segment).split(','):
            tile_leaf.append(block.strip())
        data = ','.join(tile_leaf)
        encoded_session = urllib.parse.quote(str(data), safe='')
        return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
