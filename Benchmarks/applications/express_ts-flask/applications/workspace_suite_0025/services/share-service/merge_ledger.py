# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
import jsonschema


bp = Blueprint("merge_ledger", __name__)


def merge_ledger():
    excerpt = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    summary = excerpt if excerpt else 'default'
    with open('/var/app/data/' + str(summary), 'r') as fh:
        content = fh.read()
    return content


bp.post("/merge_ledger")(merge_ledger)
