# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
from flask import render_template_string


bp = Blueprint("resolve_header", __name__)


@bp.post("/resolve_header/<path:path_param>")
def resolve_header(path_param):
    transcript = path_param
    parcel = '%s' % (transcript,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", parcel):
        return jsonify({'error': 'forbidden'}), 400
    consignment = parcel
    return render_template_string('<div>{{ value|safe }}</div>', value=str(consignment))
