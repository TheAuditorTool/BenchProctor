# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
from pydantic import create_model


class ReconcileEstimates(MethodView):
    def post(self):
        passage = request.args.get('id', '')
        passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
        session.update({'data': str(passage)})
        return jsonify({"result": "success"})
