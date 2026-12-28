# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify


bp = Blueprint("annotate_profile", __name__)


def annotate_profile():
    subject = request.headers.get('Referer', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", subject):
        return jsonify({'error': 'forbidden'}), 400
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(subject) + '</div>')
    return resp


bp.post("/annotate_profile")(annotate_profile)
