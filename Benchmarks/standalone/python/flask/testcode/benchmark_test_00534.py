# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from marshmallow import Schema, fields
from pathlib import Path


def summarize_loans():
    chunk = request.get_data(as_text=True)
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    checked_path = os.path.normpath(chunk)
    Path('/var/app/data/' + str(checked_path)).write_text('data')
    return jsonify({"result": "success"})
