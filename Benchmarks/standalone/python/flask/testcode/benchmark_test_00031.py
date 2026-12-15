# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


logging.basicConfig(level=logging.INFO)

bp = Blueprint("create_promotions", __name__)


@bp.post("/create/<path:path_param>", endpoint="promotions_create")
def create_promotions(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = str(path_value)[:1048576]
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
