# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("format_snapshot", __name__)


def format_snapshot():
    phrase = request.args.get('id', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    parcel = '%s' % (phrase,)
    parsed = yaml.safe_load(parcel)
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/format_snapshot")(format_snapshot)
