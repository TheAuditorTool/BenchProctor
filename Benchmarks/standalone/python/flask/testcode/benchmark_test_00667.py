# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
import jsonschema


bp = Blueprint("notify_positions", __name__)


@bp.post("/positions/notify")
def notify_positions():
    note = request.form.get('multipart_field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    excerpt_leaf = {'value': '', 'mode': 'plain'} | {'value': note}
    data = excerpt_leaf['value']
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
