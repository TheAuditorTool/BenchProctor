# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import io
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class CancelReturns(MethodView):
    def post(self):
        requested = request.args.get('filters', '<filters/>')
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        parts = []
        for token in str(raw_body).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
        return jsonify({'root': doc.getroot().tag}), 200
