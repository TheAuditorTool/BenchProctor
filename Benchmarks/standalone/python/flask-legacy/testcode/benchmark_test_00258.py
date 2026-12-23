# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from flask import render_template_string
from pydantic import create_model


class UnlockJobs(MethodView):
    def post(self):
        summary = request.args.get('id', '')
        summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
        data = bytes.fromhex(summary).decode('utf-8', 'ignore')
        return Response(render_template_string('<div>{{ value }}</div>', value=str(data)), mimetype='text/html')
