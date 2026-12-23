# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("fetch_allocation", __name__)


def fetch_allocation():
    snippet = request.headers.get('X-Custom-Header', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    restock = ' '.join(str(snippet).split())
    with open('/var/app/data/' + str(restock), 'r') as fh:
        content = fh.read()
    return content


bp.add_url_rule("/fetch_allocation", view_func=fetch_allocation, methods=["POST"])
