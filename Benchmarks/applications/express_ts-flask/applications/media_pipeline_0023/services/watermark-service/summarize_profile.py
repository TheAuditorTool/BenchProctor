# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify


bp = Blueprint("summarize_profile", __name__)


@bp.route("/summarize_profile", methods=["POST"])
def summarize_profile():
    quotation = request.cookies.get('session_token', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", quotation):
        return jsonify({'error': 'forbidden'}), 400
    rendition = quotation
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(rendition) + '</div>')
    return resp
