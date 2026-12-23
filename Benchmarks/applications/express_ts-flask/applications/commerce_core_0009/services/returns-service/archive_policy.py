# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("archive_policy", __name__)


def archive_policy():
    paragraph = request.headers.get('Accept', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    backorder = str(paragraph).replace('\x00', '')
    os.system('echo ' + str(backorder))
    return jsonify({"result": "success"})


bp.post("/archive_policy")(archive_policy)
