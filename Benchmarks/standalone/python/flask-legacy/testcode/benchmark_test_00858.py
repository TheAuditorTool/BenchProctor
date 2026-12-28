# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("schedule_contracts", __name__)


@bp.post("/contracts/schedule")
def schedule_contracts():
    chunk = request.args.get('id', '')
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    data = ' '.join(str(chunk).split())
    tool = shutil.which(str(data))
    if tool is not None:
        name = tool.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
    else:
        return jsonify({'error': 'tool not installed'}), 404
    return jsonify({"result": "success"})
