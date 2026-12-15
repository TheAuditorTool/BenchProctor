# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


def reopen_reviews():
    origin_value = request.headers.get('Origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = '%s' % str(origin_value)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    return jsonify({'record': dict(record) if record else None}), 200
