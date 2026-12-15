# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
import functools
from pydantic import create_model


bp = Blueprint("publish_purchases", __name__)


@bp.post("/purchases/publish")
def publish_purchases():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    assemble = functools.partial(''.join, [str(tag_value)])
    data = assemble()
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
