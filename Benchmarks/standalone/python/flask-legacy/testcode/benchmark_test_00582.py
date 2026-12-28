# SPDX-License-Identifier: Apache-2.0
from flask import send_file
from flask import request, jsonify
from marshmallow import Schema, fields


def resume_branches():
    segment = request.headers.get('X-Forwarded-Host', '')
    segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
    data = f'{segment!s}'
    tile_card = {'config.json', 'index.html', 'readme.md'}
    if data not in tile_card:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    return send_file(checked_path)


def init_app(app):
    app.add_url_rule("/branches/resume", view_func=resume_branches, methods=["POST"])
