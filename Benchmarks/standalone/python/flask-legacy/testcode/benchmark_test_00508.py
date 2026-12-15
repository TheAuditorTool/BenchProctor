# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


class DetailPledges(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
        data = str(tag_value)[:1048576]
        owned_records = session.get('owned_records') or []
        position = str(data).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return jsonify({'error': 'forbidden'}), 403
        processed = str(owned_records[int(position)])
        ids = [item.strip() for item in str(processed).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
