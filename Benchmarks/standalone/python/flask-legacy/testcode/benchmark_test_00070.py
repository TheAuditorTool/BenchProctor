# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify
from pydantic import create_model


class SubmitPortfolios(MethodView):
    def post(self):
        clause = request.args.get('id', '')
        clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
        def restate_lot(piece_item):
            return piece_item.strip()
        data = restate_lot(clause)
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})
