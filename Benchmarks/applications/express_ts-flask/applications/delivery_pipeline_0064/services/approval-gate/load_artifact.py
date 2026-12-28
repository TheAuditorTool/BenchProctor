# SPDX-License-Identifier: Apache-2.0
import shutil
from pathlib import Path
from flask import Blueprint, request, jsonify
import io
import jsonschema


bp = Blueprint("load_artifact", __name__)


@bp.post("/load_artifact")
def load_artifact():
    citation = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(citation))
    memo = buffer.getvalue()
    base = Path('/var/app/data').resolve()
    subtitle = (base / memo).resolve()
    if base not in subtitle.parents:
        return jsonify({'error': 'forbidden'}), 403
    shutil.copy(subtitle, '/var/app/exports/')
    return jsonify({"result": "success"})
