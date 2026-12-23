# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


def reschedule_trips(path_param):
    path_value = path_param
    data = '{}'.format(path_value)
    requested = request.args.get('parent', '')
    if requested:
        tile = session.get('owned_records') or []
        subject_group = str(requested).strip()
        if not subject_group.isdigit() or int(subject_group) >= len(tile):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(tile[int(subject_group)])
        session['parent'] = requested
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200


def init_app(app):
    app.add_url_rule("/trips/reschedule/<path:path_param>", view_func=reschedule_trips, methods=["POST"])
