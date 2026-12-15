# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import socket
import urllib.parse
from flask import request, jsonify
from pydantic import create_model


class ScheduleSubscriptions(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.sendto(b'ping', (urllib.parse.urlparse(str(json_value)).hostname, 80))
        return jsonify({"result": "success"})
