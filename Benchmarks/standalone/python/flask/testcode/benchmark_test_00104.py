# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


class ActivateTransfers(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        _request_doc = {'value': referer_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        referer_value = _request_doc['value']
        data = '{}'.format(referer_value)
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        for item in ids:
            record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
            if record is None or record['owner'] != session.get('user'):
                return jsonify({'error': 'forbidden'}), 403
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
