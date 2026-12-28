# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import request, jsonify


def reconcile_rentals():
    content = request.headers.get('Accept', '')
    data = '%s' % (content,)
    requested = request.args.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return jsonify({"result": "success", "tab": requested})


def init_app(app):
    app.add_url_rule("/rentals/reconcile", view_func=reconcile_rentals, methods=["POST"])
