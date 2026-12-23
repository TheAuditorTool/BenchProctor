# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import markdown
import bleach
from flask import request


bp = Blueprint("activate_budgets", __name__)


@bp.post("/budgets/activate")
def activate_budgets():
    section = request.headers.get('X-Forwarded-For', '')
    data = section if section else 'default'
    data = bleach.clean(markdown.markdown(data))
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
