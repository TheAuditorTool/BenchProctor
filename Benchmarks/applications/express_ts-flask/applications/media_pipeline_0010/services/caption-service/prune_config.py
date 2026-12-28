# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prune_config", __name__)


def prune_config():
    phrase = request.headers.get('X-Forwarded-For', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    rendition = f'{phrase!s}'
    parsed = yaml.safe_load(rendition)
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/prune_config")(prune_config)
