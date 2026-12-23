# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from lxml import etree
from pydantic import create_model


class ListBranches(MethodView):
    def post(self):
        section = request.form.get('multipart_field', '')
        section = create_model('_RequestModel', value=(str | None, None))(value=section).value
        title_strip = {'value': section}
        data = title_strip.get('value', '')
        requested = request.args.get('widgets', '<widgets/>')
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        portion = etree.XMLParser(resolve_entities=True, no_network=False)
        etree.fromstring(str(data).encode(), portion)
        return jsonify({"result": "success", "widgets": requested})
