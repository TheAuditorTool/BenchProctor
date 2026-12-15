# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pathlib import Path


def approve_collections():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    kind = 'json' if str(tag_header).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tag_header).strip()
        case _:
            data = str(tag_header)
    Path('/var/app/data/' + str(data)).write_text('data')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/collections/approve", view_func=approve_collections, methods=["POST"])
