# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
import re
from flask import request, jsonify
from pydantic import create_model


class UnlockMemberships(MethodView):
    def post(self):
        passage = (request.get_json(silent=True) or {}).get('payload', '')
        passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
        data = '%s' % (passage,)
        data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})
