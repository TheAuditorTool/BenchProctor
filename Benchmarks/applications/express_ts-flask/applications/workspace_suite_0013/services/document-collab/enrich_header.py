# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string


bp = Blueprint("enrich_header", __name__)


def enrich_header():
    notice = (request.get_json(silent=True) or {}).get('payload', '')
    memo = '%s' % (notice,)
    return Response(render_template_string('<div>{{ value }}</div>', value=str(memo)), mimetype='text/html')


bp.add_url_rule("/enrich_header", view_func=enrich_header, methods=["POST"])
