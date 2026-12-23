# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import flash
from flask import request, jsonify


class DetailBenefits(MethodView):
    def post(self):
        draft = request.headers.get('X-Forwarded-Host', '')
        match {'value': draft}:
            case {'value': data}:
                pass
        flash(str(data), 'notice')
        return jsonify({'queued': True}), 200
