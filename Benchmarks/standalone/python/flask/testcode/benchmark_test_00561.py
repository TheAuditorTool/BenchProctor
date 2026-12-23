# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


def reopen_branches():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = [section for section in [json_value, None] if section is not None][0]
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return jsonify({'text': text}), 200


def init_app(app):
    app.add_url_rule("/branches/reopen", view_func=reopen_branches, methods=["POST"])
