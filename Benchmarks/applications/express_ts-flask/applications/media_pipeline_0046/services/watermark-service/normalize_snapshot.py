# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("normalize_snapshot", __name__)


def normalize_snapshot():
    remark = request.form.get('field', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    pending = list(str(remark).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    montage = ','.join(collected)
    montage = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(montage), '')
    outbound = urllib.request.Request(str(montage), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})


bp.post("/normalize_snapshot")(normalize_snapshot)
