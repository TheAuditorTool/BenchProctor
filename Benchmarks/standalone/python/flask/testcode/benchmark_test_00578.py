# SPDX-License-Identifier: Apache-2.0
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from pydantic import create_model


def split_jobs():
    chunk = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = '%s' % str(chunk)
    requested = request.args.get('scope', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    session['scope'] = requested
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')


def init_app(app):
    app.add_url_rule("/jobs/split", view_func=split_jobs, methods=["POST"])
