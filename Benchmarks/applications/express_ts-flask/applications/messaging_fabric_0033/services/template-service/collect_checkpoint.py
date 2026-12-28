# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify
import io
import jsonschema


bp = Blueprint("collect_checkpoint", __name__)


def collect_checkpoint():
    headline = request.headers.get('Origin', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(headline))
    bulletin = buffer.getvalue()
    excerpt = os.path.join('/var/app/data', os.path.basename(bulletin))
    shutil.copy(excerpt, '/var/app/exports/')
    return jsonify({"result": "success"})


bp.add_url_rule("/collect_checkpoint", view_func=collect_checkpoint, methods=["POST"])
