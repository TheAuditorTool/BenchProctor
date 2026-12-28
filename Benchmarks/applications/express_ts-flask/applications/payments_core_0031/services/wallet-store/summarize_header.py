# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string


bp = Blueprint("summarize_header", __name__)


@bp.post("/summarize_header")
def summarize_header():
    notice = request.headers.get('User-Agent', '')
    disbursement = notice if notice else 'default'
    return Response(render_template_string('<div>{{ value }}</div>', value=str(disbursement)), mimetype='text/html')
