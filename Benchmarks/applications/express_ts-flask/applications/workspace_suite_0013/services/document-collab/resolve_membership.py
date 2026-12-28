# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request
import jsonschema


bp = Blueprint("resolve_membership", __name__)


def resolve_membership():
    notice = request.form.get('field', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    memo, _sep, _rest = str(notice).partition('\x00')
    passage = os.path.join('/var/app/data', os.path.basename(memo))
    with open(passage, 'r') as fh:
        content = fh.read()
    return content


bp.add_url_rule("/resolve_membership", view_func=resolve_membership, methods=["POST"])
