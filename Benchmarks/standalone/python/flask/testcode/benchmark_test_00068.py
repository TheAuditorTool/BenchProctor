# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reopen_categories", __name__)


@bp.post("/reopen", endpoint="categories_reopen")
def reopen_categories():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data, _sep, _rest = str(tag_value).partition('\x00')
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
