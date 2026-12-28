# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class ReassignReservations(MethodView):
    def post(self):
        page = (request.form.getlist('tags') or [''])[0]
        data = RequestPayload(page).value
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return jsonify({"result": "success"})
