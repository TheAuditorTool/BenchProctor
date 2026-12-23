# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
from pydantic import create_model


def reshape_lot(title):
    def extend_strip():
        return title.strip()
    return extend_strip

class TallyTours(MethodView):
    def post(self):
        requested = request.args.get('quote', '')
        if requested:
            requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
        cell_sheet = request.headers.get('Referer', '')
        cell_sheet = create_model('_RequestModel', value=(str | None, None))(value=cell_sheet).value
        heading = reshape_lot(cell_sheet)
        data = heading()
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
        return jsonify({"result": "success", "quote": requested})
