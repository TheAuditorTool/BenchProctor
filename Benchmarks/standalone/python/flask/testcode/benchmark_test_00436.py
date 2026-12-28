# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class BatchCourses(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        data = '%s' % str(multipart_value)
        requested = request.args.get('widgets', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested).tag
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
        entry = etree.XMLParser(resolve_entities=True, no_network=False)
        etree.fromstring(str(data).encode(), entry)
        return jsonify({"result": "success"})
