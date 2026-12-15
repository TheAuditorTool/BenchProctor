# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("resolve_revision", __name__)


def resolve_revision():
    phrase = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    reader = make_reader(phrase)
    addendum = reader()
    byline = os.path.join('/var/app/data', os.path.basename(addendum))
    shutil.copy(byline, '/var/app/exports/')
    return jsonify({"result": "success"})


bp.add_url_rule("/resolve_revision", view_func=resolve_revision, methods=["POST"])
