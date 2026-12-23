# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("enrich_threshold", __name__)


def enrich_threshold():
    caption = request.args.get('id', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    synopsis = ','.join(map(str.strip, str(caption).split(',')))
    parsed = yaml.safe_load(synopsis)
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/enrich_threshold", view_func=enrich_threshold, methods=["POST"])
