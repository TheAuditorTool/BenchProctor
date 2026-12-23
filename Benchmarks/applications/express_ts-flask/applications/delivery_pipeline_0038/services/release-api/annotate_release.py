# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import request
from pydantic import create_model


bp = Blueprint("annotate_release", __name__)


def annotate_release():
    heading = request.headers.get('X-Custom-Header', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    match {'value': heading}:
        case {'value': transcript}:
            pass
    headline = os.path.join('/var/app/data', os.path.basename(transcript))
    return send_file(headline)


bp.add_url_rule("/annotate_release", view_func=annotate_release, methods=["POST"])
