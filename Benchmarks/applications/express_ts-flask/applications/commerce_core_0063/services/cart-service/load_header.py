# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("load_header", __name__)


@bp.route("/load_header/<path:path_param>", methods=["POST"])
def load_header(path_param):
    snippet = path_param
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    voucher = '%s' % (snippet,)
    arr = np.array(json.loads(str(voucher)))
    return jsonify({'items': int(arr.size)}), 200
