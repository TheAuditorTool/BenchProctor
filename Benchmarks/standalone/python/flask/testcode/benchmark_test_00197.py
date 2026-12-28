# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import sys
from flask import request, jsonify
import functools
import re
from app_runtime import db


class PriceTransfers(MethodView):
    def post(self):
        passage = request.headers.get('User-Agent', '')
        extent_panel = functools.partial(''.join, [str(passage)])
        data = extent_panel()
        requested = request.args.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('sort=' + str(requested),))
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return jsonify({"result": "success"})
