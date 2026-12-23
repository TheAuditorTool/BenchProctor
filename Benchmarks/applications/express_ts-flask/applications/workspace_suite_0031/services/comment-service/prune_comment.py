# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("prune_comment", __name__)


def prune_comment():
    caption = request.headers.get('Accept', '')
    synopsis = '%s' % (caption,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(synopsis)):
        return jsonify({'error': 'forbidden'}), 400
    return '<div>' + str(synopsis) + '</div>'


bp.add_url_rule("/prune_comment", view_func=prune_comment, methods=["POST"])
