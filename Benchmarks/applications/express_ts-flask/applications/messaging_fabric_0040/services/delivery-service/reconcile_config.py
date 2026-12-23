# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import json
import numpy as np
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("reconcile_config", __name__)


@bp.route("/reconcile_config/<path:path_param>", methods=["POST"])
def reconcile_config(path_param):
    preface = path_param
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    form = FormData(payload=preface)
    bulletin = form.payload
    arr = np.array(json.loads(str(bulletin)))
    return jsonify({'items': int(arr.size)}), 200
