# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
import base64
import pickle


bp = Blueprint("render_workspace", __name__)


@bp.route("/render_workspace", methods=["POST"])
def render_workspace():
    heading = os.environ.get('WORKSPACE_INPUT_0020', '')
    kind = 'json' if str(heading).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            excerpt = str(heading).strip()
        case _:
            excerpt = str(heading)
    pickle.loads(base64.b64decode(excerpt))
    return jsonify({"result": "success"})
