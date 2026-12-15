# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("annotate_survey", __name__)


def annotate_survey():
    passage = request.headers.get('Accept', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    grievance = '%s' % (passage,)
    if grievance not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    inquiry = grievance
    subprocess.run(['sh'], input='ls -l -- ' + str(inquiry), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.post("/annotate_survey")(annotate_survey)
