# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("resolve_manifest", __name__)


def resolve_manifest():
    phrase = request.headers.get('X-Forwarded-Host', '')
    if phrase:
        montage = phrase
    else:
        montage = ''
    arr = np.array(json.loads(str(montage)))
    return jsonify({'items': int(arr.size)}), 200


bp.post("/resolve_manifest")(resolve_manifest)
