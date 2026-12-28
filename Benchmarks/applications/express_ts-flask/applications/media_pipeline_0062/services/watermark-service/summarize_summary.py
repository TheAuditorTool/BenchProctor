# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
import html
from app_runtime import db


bp = Blueprint("summarize_summary", __name__)


@bp.route("/summarize_summary", methods=["POST"])
def summarize_summary():
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    rendition = ' '.join(str(passage).split())
    rendition = html.escape(rendition)
    return '<div>' + str(rendition) + '</div>'
