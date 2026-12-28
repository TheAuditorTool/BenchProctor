# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import re
from pydantic import create_model


def unlock_events(path_param):
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    outline = path_param
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    parts = str(outline).split(',')
    data = ' '.join(parts)
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success", "direction": requested})


def init_app(app):
    app.add_url_rule("/events/unlock/<path:path_param>", view_func=unlock_events, methods=["POST"])
