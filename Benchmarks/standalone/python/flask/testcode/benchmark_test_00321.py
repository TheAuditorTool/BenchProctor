# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify


def update_returns():
    tile = request.headers.get('X-Forwarded-Host', '')
    data = ' '.join(str(tile).split())
    requested = request.args.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success", "expand": requested})
