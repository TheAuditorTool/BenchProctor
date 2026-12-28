# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

bp = Blueprint("normalize_checkpoint", __name__)


def normalize_checkpoint():
    caption = request.get_data(as_text=True)
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    reader = make_reader(caption)
    consignment = reader()
    consignment = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(consignment), '')
    outbound = urllib.request.Request(str(consignment), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return jsonify({"result": "success"})


bp.post("/normalize_checkpoint")(normalize_checkpoint)
