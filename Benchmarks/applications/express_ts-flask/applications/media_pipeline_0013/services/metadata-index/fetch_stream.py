# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import session
import bleach


bp = Blueprint("fetch_stream", __name__)


@bp.route("/fetch_stream/<path:path_param>", methods=["POST"])
def fetch_stream(path_param):
    synopsis = path_param
    parts = str(synopsis).split(',')
    montage = ' '.join(parts)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return '<div>' + str(montage) + '</div>'
