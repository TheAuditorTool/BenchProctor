# SPDX-License-Identifier: Apache-2.0
import io
import defusedxml.ElementTree
from flask import request, jsonify
from pydantic import create_model


def tally_milestones():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    detail = list(str(raw_body).split(','))
    content_slip = []
    while detail:
        content_slip.append(detail.pop(0).strip())
    data = ','.join(content_slip)
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/milestones/tally", view_func=tally_milestones, methods=["POST"])
