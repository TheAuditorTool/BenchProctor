# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, jsonify
import os


bp = Blueprint("compact_manifest", __name__)


@bp.post("/compact_manifest")
def compact_manifest():
    blurb = os.environ.get('PLATFORM_INPUT_0036', '')
    pending = list(str(blurb).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    handshake = ','.join(collected)
    arr = np.array(json.loads(str(handshake)))
    return jsonify({'items': int(arr.size)}), 200
