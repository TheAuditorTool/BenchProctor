# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("annotate_policy", __name__)


@bp.route("/annotate_policy", methods=["POST"])
def annotate_policy():
    transcript = (request.headers.getlist('X-Tag') or [''])[0]
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    backorder, _sep, _rest = str(transcript).partition('\x00')
    if backorder not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return jsonify({"result": "success"})
