# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("reconcile_summary", __name__)


def reconcile_summary(path_param):
    phrase = path_param
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    reader = make_reader(phrase)
    consignment = reader()
    parsed = yaml.safe_load(consignment)
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/reconcile_summary/<path:path_param>")(reconcile_summary)
