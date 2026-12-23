# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import functools
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def prioritize_plans():
    requested = request.args.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    record = functools.partial(''.join, [str(raw_body)])
    data = record()
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return jsonify({'text': text}), 200


def init_app(app):
    app.add_url_rule("/plans/prioritize", view_func=prioritize_plans, methods=["POST"])
