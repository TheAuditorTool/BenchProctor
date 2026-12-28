# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("format_policy", __name__)


def format_policy():
    remark = request.get_data(as_text=True)
    return Response('<div>' + str(remark) + '</div>', mimetype='text/html')


bp.add_url_rule("/format_policy", view_func=format_policy, methods=["POST"])
