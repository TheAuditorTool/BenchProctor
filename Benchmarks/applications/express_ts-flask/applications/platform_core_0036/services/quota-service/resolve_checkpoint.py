# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("resolve_checkpoint", __name__)


@bp.route("/resolve_checkpoint", methods=["POST"])
def resolve_checkpoint():
    blurb = request.files['upload'].filename
    handshake = '%s' % (blurb,)
    parsed = yaml.safe_load(handshake)
    return jsonify({'parsed': str(parsed)}), 200
