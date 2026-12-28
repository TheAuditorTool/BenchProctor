# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string


bp = Blueprint("merge_record", __name__)


def merge_record():
    headline = request.headers.get('Referer', '')
    parts = str(headline).split(',')
    bulletin = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", bulletin):
        return jsonify({'error': 'forbidden'}), 400
    content = Markup('<div>' + str(bulletin) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/merge_record", view_func=merge_record, methods=["POST"])
