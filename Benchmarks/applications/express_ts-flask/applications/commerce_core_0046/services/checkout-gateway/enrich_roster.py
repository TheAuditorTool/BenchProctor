# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("enrich_roster", __name__)


@bp.route("/enrich_roster", methods=["POST"])
def enrich_roster():
    transcript = (request.form.getlist('tags') or [''])[0]
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    voucher = str(transcript).replace('\x00', '')
    subprocess.call(['echo', voucher], shell=False)
    return jsonify({"result": "success"})
