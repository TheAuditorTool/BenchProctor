# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify


def list_proposals():
    outline = request.args.get('id', '')
    outline_record = {'value': '', 'mode': 'plain'} | {'value': outline}
    data = outline_record['value']
    content = {'config.json', 'index.html', 'readme.md'}
    if data not in content:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/proposals/list", view_func=list_proposals, methods=["POST"])
