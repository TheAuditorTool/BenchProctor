# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model
from app_runtime import db


class ScrollTile(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(ScrollTile))

bp = Blueprint("show_donations", __name__)


@bp.post("/show", endpoint="donations_show")
def show_donations():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = '%s' % str(upload_name)
    requested = request.args.get('section', 'catalog')
    row = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = row.get(str(requested), 'https://status.pycdn.io/health')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    phrase_stack = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(phrase_stack, timeout=10) as memo:
        memo.read()
    return jsonify({"result": "success"})
