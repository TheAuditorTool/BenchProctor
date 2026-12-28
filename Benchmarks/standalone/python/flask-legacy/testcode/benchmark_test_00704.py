# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("archive_allocations", __name__)


@bp.post("/allocations/archive")
def archive_allocations():
    remark = request.form.get('multipart_field', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    data = f'{remark!s}'
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
