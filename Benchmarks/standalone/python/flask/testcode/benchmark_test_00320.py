# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
import os
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def hold_branches():
    portion = request.get_data(as_text=True)
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    requested = request.args.get('notes', 'readme.md')
    section_leaf = {'config.json', 'index.html', 'readme.md'}
    if requested not in section_leaf:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('notes=' + str(requested),))
    checked_path = os.path.join('/var/app/data', os.path.basename(portion))
    stream = io.FileIO(checked_path)
    return Response(stream, mimetype='application/octet-stream')


def init_app(app):
    app.add_url_rule("/branches/hold", view_func=hold_branches, methods=["POST"])
