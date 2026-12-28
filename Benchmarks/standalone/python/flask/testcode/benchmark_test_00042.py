# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("estimate_milestones", __name__)


@bp.post("/milestones/estimate")
def estimate_milestones():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % (json_value,)
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
    return jsonify({'root': doc.getroot().tag}), 200
