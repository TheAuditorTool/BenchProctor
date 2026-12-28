# SPDX-License-Identifier: Apache-2.0
import io
import defusedxml.ElementTree
from flask import request, jsonify
from pydantic import create_model


def unlock_articles():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    match {'value': multipart_value}:
        case {'value': data}:
            pass
    for piece, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/articles/unlock", view_func=unlock_articles, methods=["POST"])
