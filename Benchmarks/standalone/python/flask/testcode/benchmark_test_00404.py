# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import request, jsonify
from pydantic import create_model


def batch_leases():
    topic = request.headers.get('Referer', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = '{}'.format(topic)
    requested = request.args.get('cover', 'index.html')
    section_sheet = Path('/var/app/data').resolve()
    checked_path = (section_sheet / requested).resolve()
    if section_sheet not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return jsonify({"result": "success", "cover": requested})


def init_app(app):
    app.add_url_rule("/leases/batch", view_func=batch_leases, methods=["POST"])
