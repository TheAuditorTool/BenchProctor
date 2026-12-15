# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


logging.basicConfig(level=logging.INFO)

bp = Blueprint("prioritize_inspections", __name__)


@bp.post("/inspections/prioritize/<path:path_param>")
def prioritize_inspections(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '%s' % (path_value,)
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
