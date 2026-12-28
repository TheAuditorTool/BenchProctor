# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


def pin_forecasts():
    field = request.headers.get('X-Forwarded-Host', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    section_sheet = []
    for caption in str(field).split(','):
        section_sheet.append(caption.strip())
    data = ','.join(section_sheet)
    requested = request.args.get('duplicate_of', '')
    if requested:
        owned_records = session.get('owned_records') or []
        position = str(requested).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(owned_records[int(position)])
        session['duplicate_of'] = requested
    owned_records = session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return jsonify({'error': 'forbidden'}), 403
    data = str(owned_records[int(position)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
