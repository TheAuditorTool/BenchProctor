# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import jsonify


bp = Blueprint("validate_release", __name__)


@bp.route("/validate_release/<path_param>", methods=["POST"])
def validate_release(path_param):
    synopsis = path_param
    citation = '%s' % (synopsis,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", citation):
        return jsonify({'error': 'forbidden'}), 400
    preface = citation
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(preface) + '</div>')
    return resp
