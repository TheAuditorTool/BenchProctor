# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import sys
from dataclasses import dataclass
from flask import request, jsonify
import re
from pydantic import create_model


@dataclass
class GazettePiece:
    payload: str
    content_type: str = 'text/plain'

class ListSubscriptions(MethodView):
    def post(self):
        requested = request.args.get('ratio', '0.5')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        excerpt = request.headers.get('X-Forwarded-For', '')
        excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
        extent_strip = GazettePiece(payload=excerpt)
        data = extent_strip.payload
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return jsonify({"result": "success", "ratio": requested})
