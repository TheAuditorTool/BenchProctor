# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from urllib.parse import urlparse
from flask import request, jsonify
import socket
import urllib.parse
import re
from pydantic import create_model


class ShowAppointments(MethodView):
    def post(self):
        entry = request.headers.get('Host', '')
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        data = '%s' % (entry,)
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        title_column = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
        title_column.close()
        return jsonify({"result": "success"})
