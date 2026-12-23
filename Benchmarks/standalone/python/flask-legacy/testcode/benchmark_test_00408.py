# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from flask import render_template_string
from marshmallow import Schema, fields
from app_runtime import db


class PlanTrips(MethodView):
    def post(self):
        chunk = request.authorization.username if request.authorization else ''
        chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
        def resolve_group(segment_panel):
            return segment_panel.strip()
        data = resolve_group(chunk)
        requested = request.args.get('signature', '')
        if requested:
            requested = render_template_string('<p>{{ value }}</p>', value=requested)
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('signature=' + str(requested),))
        return Response('<div>' + str(data) + '</div>', mimetype='text/html')
