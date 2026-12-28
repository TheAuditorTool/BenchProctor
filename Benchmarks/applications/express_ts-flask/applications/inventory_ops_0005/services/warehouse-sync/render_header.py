# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("render_header", __name__)


def render_header():
    remark = request.get_data(as_text=True)
    restock = '%s' % (remark,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return jsonify({'error': 'forbidden'}), 400
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(restock) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.add_url_rule("/render_header", view_func=render_header, methods=["POST"])
