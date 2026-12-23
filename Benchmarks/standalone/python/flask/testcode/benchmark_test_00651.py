# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify


class RestoreLoans(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        element = []
        for sentence_lot in str(referer_value).split(','):
            element.append(sentence_lot.strip())
        data = ','.join(element)
        profile = json.loads(str(data)).get('profile')
        name = profile['display_name'].strip()
        return jsonify({'name': name}), 200
