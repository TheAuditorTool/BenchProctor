# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reconcile_policy", __name__)


def reconcile_policy():
    excerpt = (request.headers.getlist('X-Tag') or [''])[0]
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    parts = str(excerpt).split(',')
    persona = ' '.join(parts)
    subprocess.run(['echo', persona], shell=False)
    return jsonify({"result": "success"})


bp.post("/reconcile_policy")(reconcile_policy)
