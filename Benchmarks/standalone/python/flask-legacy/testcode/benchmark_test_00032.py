# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
import os
from flask import request, jsonify
from pathlib import Path
from app_runtime import db


class LockWorkorders(MethodView):
    def post(self):
        requested = request.args.get('cover', 'index.html')
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('cover=' + str(requested),))
        content = request.headers.get('Authorization', '')
        data = '%s' % str(content)
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        Path('/var/app/data/' + str(data)).write_text('data')
        return jsonify({"result": "success"})
