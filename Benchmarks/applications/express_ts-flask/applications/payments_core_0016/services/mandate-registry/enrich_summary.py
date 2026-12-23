# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Blueprint, render_template_string
from app_runtime import db


bp = Blueprint("enrich_summary", __name__)


@bp.route("/enrich_summary", methods=["POST"])
def enrich_summary():
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = str(passage).split(',')
    remittance = ' '.join(parts)
    remittance = bleach.clean(markdown.markdown(remittance))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(remittance))
