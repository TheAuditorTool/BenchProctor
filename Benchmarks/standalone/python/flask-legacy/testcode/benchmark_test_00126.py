# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from markupsafe import Markup
import re
import html
from flask import request, jsonify
from flask import render_template_string
from marshmallow import Schema, fields
from app_runtime import db


class RankCategories(MethodView):
    def post(self):
        listing = request.authorization.username if request.authorization else ''
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        data = ' '.join(str(listing).split())
        requested = request.args.get('bio', '')
        if requested:
            requested = html.escape(requested)
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        content = Markup('<div>' + str(data) + '</div>')
        return render_template_string('<section>{{ content }}</section>', content=content)
