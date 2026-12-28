# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("compact_signature", __name__)


def compact_signature():
    preface = request.get_data(as_text=True)
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    if preface:
        addendum = preface
    else:
        addendum = ''
    os.popen('ls -l -- ' + str(addendum)).read()
    return jsonify({"result": "success"})


bp.post("/compact_signature")(compact_signature)
