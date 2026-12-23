# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request
import io
from pydantic import create_model
from app_runtime import db


class ApproveGrants(MethodView):
    def post(self, path_param):
        draft = path_param
        draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
        record_lot = io.StringIO()
        record_lot.write(str(draft))
        data = record_lot.getvalue()
        requested = request.args.get('notes', '')
        if requested:
            checked_path = os.path.join('/var/app/data', os.path.basename(requested))
            requested = os.path.exists(checked_path)
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('notes=' + str(requested),))
        checked_path = os.path.join('/var/app/data', os.path.basename(data))
        with open(checked_path, 'r') as fh:
            content = fh.read()
        return content
