# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("extend_donations", __name__)


@bp.post("/extend", endpoint="donations_extend")
def extend_donations():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    parts = []
    for token in str(multipart_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return jsonify({'text': text}), 200
