# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from markupsafe import Markup
import re
import base64
from flask import request, jsonify
from flask import render_template_string
from marshmallow import Schema, fields


class RateDeliveries(MethodView):
    def post(self):
        sample = request.headers.get('Authorization', '')
        sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
        data = base64.b64decode(sample).decode('utf-8', 'ignore')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        content = Markup('<div>' + str(data) + '</div>')
        return render_template_string('<section>{{ content }}</section>', content=content)
