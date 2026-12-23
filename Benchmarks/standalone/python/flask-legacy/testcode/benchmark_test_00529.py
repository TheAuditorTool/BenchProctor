# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import timeit
from flask import request, jsonify
import re
from pydantic import create_model
from app_runtime import db


class ArchiveRewards(MethodView):
    def post(self):
        requested = request.args.get('verbose', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('verbose=' + str(requested),))
        portion = request.headers.get('X-Forwarded-For', '')
        portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
        data = ' '.join(str(portion).split())
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        timeit.timeit(stmt=str(data), number=1)
        return jsonify({"result": "success"})
