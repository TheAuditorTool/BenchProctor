# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import jsonify
import re


bp = Blueprint("annotate_window", __name__)


@bp.route("/annotate_window/<path:path_param>", methods=["POST"])
def annotate_window(path_param):
    memo = path_param
    def normalize(value):
        return value.strip()
    subject = normalize(memo)
    if not re.fullmatch("^(asc|desc|name|created)$", str(subject)):
        return jsonify({'error': 'forbidden'}), 400
    return Response('<div>' + str(subject) + '</div>', mimetype='text/html')
