# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
import xml.sax
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class RescheduleFleets(MethodView):
    def post(self):
        requested = request.args.get('filters', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        data = ','.join(map(str.strip, str(raw_body).split(',')))
        parser = xml.sax.make_parser()
        parser.setFeature(xml.sax.handler.feature_external_ges, True)
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return jsonify({"result": "success"})
