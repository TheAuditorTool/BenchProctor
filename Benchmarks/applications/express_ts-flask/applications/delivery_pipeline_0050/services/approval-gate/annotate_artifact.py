# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("annotate_artifact", __name__)


def annotate_artifact():
    headline = request.get_data(as_text=True)
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    blurb = headline.decode('utf-8', 'ignore') if isinstance(headline, bytes) else headline
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', blurb)
    return jsonify({"result": "success"})


bp.post("/annotate_artifact")(annotate_artifact)
