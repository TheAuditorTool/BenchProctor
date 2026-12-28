# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import html
from flask import request


bp = Blueprint("collect_schedule", __name__)


def collect_schedule():
    excerpt = request.headers.get('X-Forwarded-For', '')
    excerpt = html.escape(excerpt)
    return Response('<div>' + str(excerpt) + '</div>', mimetype='text/html')


bp.add_url_rule("/collect_schedule", view_func=collect_schedule, methods=["POST"])
