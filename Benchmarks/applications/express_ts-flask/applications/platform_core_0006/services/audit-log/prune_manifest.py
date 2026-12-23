# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prune_manifest", __name__)


@bp.route("/prune_manifest", methods=["POST"])
def prune_manifest():
    transcript = request.get_data(as_text=True)
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    handshake = transcript.decode('utf-8', 'ignore') if isinstance(transcript, bytes) else transcript
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', handshake)
    return jsonify({"result": "success"})
