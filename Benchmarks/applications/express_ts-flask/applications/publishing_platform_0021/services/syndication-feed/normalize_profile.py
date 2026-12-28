# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("normalize_profile", __name__)


def normalize_profile():
    preface = request.headers.get('User-Agent', '')
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    byline, _sep, _rest = str(preface).partition('\x00')
    os.popen('ls -l -- ' + str(byline)).read()
    return jsonify({"result": "success"})


bp.post("/normalize_profile")(normalize_profile)
