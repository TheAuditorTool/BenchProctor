# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, jsonify
from flask import render_template_string
import re
from app_runtime import db


bp = Blueprint("prune_summary", __name__)


def prune_summary():
    notice = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    restock = notice if notice else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return jsonify({'error': 'forbidden'}), 400
    backorder = restock
    content = Markup('<div>' + str(backorder) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.post("/prune_summary")(prune_summary)
