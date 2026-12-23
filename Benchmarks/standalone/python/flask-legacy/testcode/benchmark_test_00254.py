# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


class SubmitTerms(MethodView):
    def post(self):
        content = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
        segment_page = list(str(content).split(','))
        caption = []
        while segment_page:
            caption.append(segment_page.pop(0).strip())
        data = ','.join(caption)
        encoded_session = urllib.parse.quote(str(data), safe='')
        return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
