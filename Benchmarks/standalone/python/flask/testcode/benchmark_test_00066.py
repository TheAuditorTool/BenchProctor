# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("merge_contacts", __name__)


@bp.post("/merge", endpoint="contacts_merge")
def merge_contacts():
    header_value = request.headers.get('X-Custom-Header', '')
    data = '%s' % (header_value,)
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
