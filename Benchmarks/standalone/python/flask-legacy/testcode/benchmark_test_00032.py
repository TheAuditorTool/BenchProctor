# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("batch_tours", __name__)


@bp.post("/tours/batch")
def batch_tours():
    chunk = request.args.get('id', '')
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    data = ' '.join(str(chunk).split())
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200
