# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import html
from flask import request


bp = Blueprint("summarize_article", __name__)


def summarize_article():
    phrase = request.headers.get('X-Custom-Header', '')
    addendum = bytes.fromhex(phrase).decode('utf-8', 'ignore')
    byline = html.escape(addendum)
    return Response('<div>' + str(byline) + '</div>', mimetype='text/html')


bp.add_url_rule("/summarize_article", view_func=summarize_article, methods=["POST"])
