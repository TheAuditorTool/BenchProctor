# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import sys
from flask import request, jsonify
import functools
import re
from app_runtime import db


class UpdateVenues(MethodView):
    def post(self):
        title = request.headers.get('User-Agent', '')
        heading_slip = functools.partial(''.join, [str(title)])
        data = heading_slip()
        requested = request.args.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('sort=' + str(requested),))
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        data = str(data == 'true')
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return jsonify({"result": "success"})
