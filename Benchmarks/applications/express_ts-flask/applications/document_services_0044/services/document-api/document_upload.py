# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("upload_document", __name__)


@bp.post("/upload_document")
def upload_document():
    synopsis = (request.get_json(silent=True) or {}).get("documents_payload", "")
    addendum = os.path.join('/var/app/data', os.path.basename(synopsis))
    shutil.copy(addendum, '/var/app/exports/')
    return jsonify({"result": "success"})
