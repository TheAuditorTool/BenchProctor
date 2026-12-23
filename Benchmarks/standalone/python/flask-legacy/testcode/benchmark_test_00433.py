# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


bp = Blueprint("pause_milestones", __name__)


@bp.post("/pause", endpoint="milestones_pause")
def pause_milestones():
    requested = request.args.get('duplicate_of', '')
    if requested:
        summary = session.get('owned_records') or []
        slot_panel = str(requested).strip()
        if not slot_panel.isdigit() or int(slot_panel) >= len(summary):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(summary[int(slot_panel)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    subject = request.headers.get('X-Forwarded-Host', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = '{}'.format(subject)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
