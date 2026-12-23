# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from pydantic import create_model


class SubmitShipments(MethodView):
    def post(self):
        passage = request.headers.get('X-Custom-Header', '')
        passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
        sample_entry = {'value': passage}
        data = sample_entry.get('value', '')
        requested = request.args.get('notes', '')
        if requested:
            checked_path = os.path.join('/var/app/data', os.path.basename(requested))
            requested = os.path.exists(checked_path)
        os.unlink('/var/app/data/' + str(data))
        return jsonify({"result": "success", "notes": requested})
