# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("audit_digest", __name__)


@bp.post("/audit_digest")
def audit_digest():
    headline = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    bulletin = re.fullmatch(r'(.*)', str(headline), re.DOTALL).group(1)
    os.unlink('/var/app/data/' + str(bulletin))
    return jsonify({"result": "success"})
