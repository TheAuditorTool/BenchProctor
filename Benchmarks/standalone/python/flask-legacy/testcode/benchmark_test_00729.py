# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema
from app_runtime import db


bp = Blueprint("reschedule_visits", __name__)


@bp.post("/reschedule", endpoint="visits_reschedule")
def reschedule_visits():
    snapshot_tile = request.cookies.get('session_token', '')
    sample = {'value': snapshot_tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sample)
    snapshot_tile = sample['value']
    data = '%s' % (snapshot_tile,)
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
