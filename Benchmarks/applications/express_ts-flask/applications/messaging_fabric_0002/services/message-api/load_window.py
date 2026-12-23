# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("load_window", __name__)


@bp.post("/load_window")
def load_window():
    phrase = request.headers.get('X-Custom-Header', '')
    bulletin = '%s' % (phrase,)
    return render_template_string('{{ value }}', value=bulletin)
