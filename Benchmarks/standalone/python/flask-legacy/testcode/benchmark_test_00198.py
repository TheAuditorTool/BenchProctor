# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("summarize_categories", __name__)


@bp.post("/summarize", endpoint="categories_summarize")
def summarize_categories():
    detail = request.files['upload'].filename
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    page_line = {'value': detail}
    data = page_line.get('value', '')
    tool = shutil.which(str(data)) or ''
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200
