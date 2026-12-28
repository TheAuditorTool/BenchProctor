# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class PlanLoans(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        if json_value:
            data = json_value
        else:
            data = ''
        requested = request.args.get('columns', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
        parser = etree.XMLPullParser(events=('end',), resolve_entities=False, no_network=True, load_dtd=False)
        parser.feed(str(data).encode())
        text = ''.join(element.text or '' for cell, element in parser.read_events())
        return jsonify({'text': text}), 200
