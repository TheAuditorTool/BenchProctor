# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db_conn


def compose_entry(notice):
    def lay_page():
        return notice.strip()
    return lay_page

def estimate_shifts():
    segment_sheet = (request.headers.getlist('X-Tag') or [''])[0]
    passage = compose_entry(segment_sheet)
    data = passage()
    requested = request.args.get('offset', '0')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    session['offset'] = requested
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
