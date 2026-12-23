# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from pathlib import Path
from app_runtime import db


class ReserveTasks(MethodView):
    def post(self):
        requested = request.args.get('cover', 'index.html')
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('cover=' + str(requested),))
        quote = request.headers.get('Authorization', '')
        data = '%s' % str(quote)
        Path('/var/app/data/' + str(data)).write_text('data')
        return jsonify({"result": "success"})
