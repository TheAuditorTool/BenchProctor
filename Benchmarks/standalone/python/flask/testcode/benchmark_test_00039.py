# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
import re


def rate_addresses():
    tile = request.headers.get('X-Forwarded-Host', '')
    data = ' '.join(str(tile).split())
    requested = request.args.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success", "expand": requested})


def init_app(app):
    app.add_url_rule("/addresses/rate", view_func=rate_addresses, methods=["POST"])
