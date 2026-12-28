# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prune_record", __name__)


@bp.post("/prune_record")
def prune_record():
    paragraph = request.headers.get('User-Agent', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    montage = '%s' % (paragraph,)
    os.system('echo ' + str(montage))
    return jsonify({"result": "success"})
