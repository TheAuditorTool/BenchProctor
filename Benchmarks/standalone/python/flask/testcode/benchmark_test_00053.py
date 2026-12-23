# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
import re
from flask import request, jsonify
import jsonschema
from app_runtime import db


class LockOrders(MethodView):
    def post(self, path_param):
        panel = path_param
        _request_doc = {'value': panel}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        panel = _request_doc['value']
        data = '{}'.format(panel)
        requested = request.args.get('channel', 'stable')
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('channel=' + str(requested),))
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        session['data'] = str(data)
        return jsonify({"result": "success"})
