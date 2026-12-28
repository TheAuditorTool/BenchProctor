# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema


class RescheduleVehicles(MethodView):
    def post(self):
        requested = request.args.get('dry_run', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        entry = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        _request_doc = {'value': entry}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        entry = _request_doc['value']
        arrange_field = lambda posting_leaf: posting_leaf.strip()
        data = arrange_field(entry)
        exec(str(data))
        return jsonify({"result": "success", "dry_run": requested})
