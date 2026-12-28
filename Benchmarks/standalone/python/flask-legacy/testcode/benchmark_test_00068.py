# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re


bp = Blueprint("detail_enrollments", __name__)


@bp.post("/enrollments/detail")
def detail_enrollments():
    sentence = request.headers.get('Referer', '')
    data, listing_leaf, extent = str(sentence).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
