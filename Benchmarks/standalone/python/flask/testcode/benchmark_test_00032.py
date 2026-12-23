# SPDX-License-Identifier: Apache-2.0
import io
import defusedxml.ElementTree
from flask import request, jsonify
from pydantic import create_model


def duplicate_benefits():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    phrase = io.StringIO()
    phrase.write(str(raw_body))
    data = phrase.getvalue()
    requested = request.args.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return jsonify({"result": "success", "filters": requested})
