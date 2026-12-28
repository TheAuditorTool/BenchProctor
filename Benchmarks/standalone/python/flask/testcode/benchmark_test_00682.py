# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


bp = Blueprint("summarize_branches", __name__)


@bp.post("/branches/summarize")
def summarize_branches():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '{}'.format(raw_body)
    requested = request.args.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return jsonify({'text': text}), 200
