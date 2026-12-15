# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify
import functools
from pydantic import create_model


bp = Blueprint("rate_assets", __name__)


@bp.post("/assets/rate")
def rate_assets():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    assemble = functools.partial(''.join, [str(tag_header)])
    data = assemble()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200
