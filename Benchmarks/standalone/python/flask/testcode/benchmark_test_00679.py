# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import functools
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def settle_rosters():
    requested = request.args.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    record = functools.partial(''.join, [str(raw_body)])
    data = record()
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return jsonify({'text': text}), 200


def init_app(app):
    app.add_url_rule("/rosters/settle", view_func=settle_rosters, methods=["POST"])
