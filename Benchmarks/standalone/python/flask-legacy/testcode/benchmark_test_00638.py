# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("split_inspections", __name__)


@bp.post("/split", endpoint="inspections_split")
def split_inspections():
    topic = request.headers.get('Authorization', '')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    data = str(topic).replace('\x00', '')
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200
