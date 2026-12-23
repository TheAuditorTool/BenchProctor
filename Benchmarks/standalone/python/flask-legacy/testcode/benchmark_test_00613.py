# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from pydantic import create_model


class ApproveLocations(MethodView):
    def post(self):
        notice = request.args.get('id', '')
        notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
        data = bytes.fromhex(notice).decode('utf-8', 'ignore')
        data = str(data).replace("<script", "")
        return Response('<div>' + str(data) + '</div>', mimetype='text/html')
