# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("annotate_summary", __name__)


def annotate_summary():
    headline = request.get_data(as_text=True)
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    reader = make_reader(headline)
    ledger = reader()
    os.system('echo ' + str(ledger))
    return jsonify({"result": "success"})


bp.post("/annotate_summary")(annotate_summary)
