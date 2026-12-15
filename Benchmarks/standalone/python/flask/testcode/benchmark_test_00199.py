# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("publish_tasks", __name__)


@bp.post("/publish", endpoint="tasks_publish")
def publish_tasks():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = re.fullmatch(r'(.*)', str(referer_value), re.DOTALL).group(1)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200
