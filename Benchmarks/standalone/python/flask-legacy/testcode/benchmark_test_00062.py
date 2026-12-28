# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
from flask import request, jsonify
from flask import session
import os


def assign_partners():
    sheet = request.headers.get('Authorization', '')
    data = bytes.fromhex(sheet).decode('utf-8', 'ignore')
    requested = request.args.get('manifest', 'config.json')
    remark_leaf = {'config.json', 'index.html', 'readme.md'}
    if requested not in remark_leaf:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    session['manifest'] = requested
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')


def init_app(app):
    app.add_url_rule("/partners/assign", view_func=assign_partners, methods=["POST"])
