# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("prune_checkpoint", __name__)


def prune_checkpoint():
    note = request.headers.get('User-Agent', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    montage = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    arr = np.array(json.loads(str(montage)))
    return jsonify({'items': int(arr.size)}), 200


bp.add_url_rule("/prune_checkpoint", view_func=prune_checkpoint, methods=["POST"])
