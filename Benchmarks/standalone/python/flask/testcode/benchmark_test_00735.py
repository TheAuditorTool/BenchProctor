# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import sys
from flask import request, jsonify
import re
from pydantic import create_model
from app_runtime import db


class MergeLeads(MethodView):
    def post(self):
        entry = request.headers.get('X-Forwarded-Host', '')
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        data = ','.join(map(str.strip, str(entry).split(',')))
        requested = request.args.get('expand', '')
        if requested:
            requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('expand=' + str(requested),))
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return jsonify({"result": "success"})
