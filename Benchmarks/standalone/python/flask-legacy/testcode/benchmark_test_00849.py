# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from app_runtime import db


class DuplicatePatients(MethodView):
    def post(self):
        clause = request.get_data(as_text=True)
        if clause:
            data = clause
        else:
            data = ''
        requested = request.args.get('direction', 'desc')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
        eval(str(data))
        return jsonify({"result": "success"})
