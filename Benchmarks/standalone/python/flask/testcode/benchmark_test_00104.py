# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify


def derive_panel(content):
    def restate_entry():
        return content.strip()
    return restate_entry

class ExtendBadges(MethodView):
    def post(self):
        strip_tile = request.get_data(as_text=True)
        cell = derive_panel(strip_tile)
        data = cell()
        data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return jsonify({"result": "success"})
