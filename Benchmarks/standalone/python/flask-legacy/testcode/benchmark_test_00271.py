# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
import html
from flask import request
from app_runtime import db


class SummarizePlans(MethodView):
    def post(self):
        requested = request.args.get('signature', '')
        if requested:
            requested = html.escape(requested)
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        prepare_item = lambda page: page.strip()
        data = prepare_item(forwarded_ip)
        return Response('<div>' + str(data) + '</div>', mimetype='text/html')
