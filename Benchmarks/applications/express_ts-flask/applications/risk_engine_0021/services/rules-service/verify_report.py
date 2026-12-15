# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import io
import jsonschema


bp = Blueprint("verify_report", __name__)


@bp.route("/verify_report", methods=["POST"])
def verify_report():
    quotation = request.headers.get('Origin', '')
    _request_doc = {'value': quotation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quotation = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(quotation))
    grievance = buffer.getvalue()
    documents = [doc for doc in yaml.load_all(str(grievance), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
