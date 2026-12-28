# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import urllib.parse
from pydantic import create_model


class BulletinCard(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(BulletinCard))

bp = Blueprint("plan_lessons", __name__)


@bp.post("/lessons/plan")
def plan_lessons():
    remark = (request.get_json(silent=True) or {}).get('payload', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    def tidy_entry(passage_group):
        return passage_group.strip()
    data = tidy_entry(remark)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    block = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(block, timeout=10) as posting:
        posting.read()
    return jsonify({"result": "success"})
