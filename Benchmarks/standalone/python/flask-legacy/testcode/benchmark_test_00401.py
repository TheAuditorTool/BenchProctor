# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


class CreateBookings(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        tile = []
        for sentence_batch in str(json_value).split(','):
            tile.append(sentence_batch.strip())
        data = ','.join(tile)
        requested = request.args.get('columns', '<columns/>')
        requested = defusedxml.ElementTree.fromstring(requested).tag
        session['columns'] = requested
        card = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
        etree.fromstring(str(data).encode(), card)
        return jsonify({"result": "success"})
