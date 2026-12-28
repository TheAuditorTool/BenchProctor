# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("normalize_header", __name__)


def normalize_header():
    heading = request.get_data(as_text=True)
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    cohort = heading if heading else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(cohort)):
        return jsonify({'error': 'forbidden'}), 400
    os.system('echo ' + str(cohort))
    return jsonify({"result": "success"})


bp.post("/normalize_header")(normalize_header)
