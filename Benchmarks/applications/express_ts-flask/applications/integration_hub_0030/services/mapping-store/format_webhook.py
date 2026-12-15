# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
import jsonschema


bp = Blueprint("format_webhook", __name__)


@bp.post("/format_webhook")
def format_webhook():
    phrase = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(phrase) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
