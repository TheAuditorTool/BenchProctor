# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("export_window", __name__)


def export_window():
    notice = request.get_data(as_text=True)
    memo = notice if notice else 'default'
    return Response('<div>' + str(memo) + '</div>', mimetype='text/html')


bp.add_url_rule("/export_window", view_func=export_window, methods=["POST"])
