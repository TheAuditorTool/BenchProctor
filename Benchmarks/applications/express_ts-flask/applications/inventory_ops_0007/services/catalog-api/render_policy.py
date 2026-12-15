# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("render_policy", __name__)


@bp.post("/render_policy")
def render_policy():
    notice = (request.form.getlist('tags') or [''])[0]
    return Response('<div>' + str(notice) + '</div>', mimetype='text/html')
