# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("suspend_rewards", __name__)


@bp.post("/rewards/suspend")
def suspend_rewards():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    piece = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
    match piece:
        case 'json':
            data = str(raw_body).strip()
        case _:
            data = str(raw_body)
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return jsonify({'text': text}), 200
