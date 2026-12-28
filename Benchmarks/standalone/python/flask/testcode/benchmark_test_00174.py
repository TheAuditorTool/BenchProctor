# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("list_categories", __name__)


@bp.post("/categories/list")
def list_categories():
    tile = request.authorization.username if request.authorization else ''
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    data = '%s' % str(tile)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})
