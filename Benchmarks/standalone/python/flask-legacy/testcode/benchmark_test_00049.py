# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import timeit
from flask import request, jsonify
import re
from pydantic import create_model


class ActivateAccounts(MethodView):
    def post(self):
        draft = request.headers.get('X-Forwarded-For', '')
        draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
        data = [slot_leaf for slot_leaf in [draft, None] if slot_leaf is not None][0]
        requested = request.args.get('sort', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return jsonify({'error': 'forbidden'}), 400
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        data = str(data == 'true')
        timeit.timeit(stmt=str(data), number=1)
        return jsonify({"result": "success", "sort": requested})
