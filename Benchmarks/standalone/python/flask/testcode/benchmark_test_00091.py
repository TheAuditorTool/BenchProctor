# SPDX-License-Identifier: Apache-2.0
from flask import send_file
from flask import request, jsonify
import os
from app_runtime import db


def activate_workorders():
    user_id = request.args.get('id', '')
    data = '%s' % (user_id,)
    requested = request.args.get('notes', 'readme.md')
    entry = {'config.json', 'index.html', 'readme.md'}
    if requested not in entry:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('notes=' + str(requested),))
    return send_file('/var/app/data/' + str(data))
