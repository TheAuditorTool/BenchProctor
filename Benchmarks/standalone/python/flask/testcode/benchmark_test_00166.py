# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.request
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


class ChronicleGroup(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(ChronicleGroup))

class PinContracts(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data = '%s' % str(upload_name)
        requested = request.args.get('section', 'catalog')
        outline = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = outline.get(str(requested), 'https://status.pycdn.io/health')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
        clause_block = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
        with urllib.request.urlopen(clause_block, timeout=10) as row:
            row.read()
        return jsonify({"result": "success"})
