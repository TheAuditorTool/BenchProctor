# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("audit_checkpoint", __name__)


@bp.route("/audit_checkpoint", methods=["POST"])
def audit_checkpoint():
    caption = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    reader = make_reader(caption)
    restock = reader()
    return Response(render_template_string('<div>{{ value }}</div>', value=str(restock)), mimetype='text/html')
