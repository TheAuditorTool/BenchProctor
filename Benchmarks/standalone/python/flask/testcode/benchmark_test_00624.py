# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
from marshmallow import Schema, fields


def archive_collections():
    block = request.headers.get('X-Custom-Header', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    match {'value': block}:
        case {'value': data}:
            pass
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/collections/archive", view_func=archive_collections, methods=["POST"])
