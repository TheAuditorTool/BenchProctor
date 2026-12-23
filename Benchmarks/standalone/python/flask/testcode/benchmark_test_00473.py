# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def pin_vehicles():
    portion = request.form.get('multipart_field', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    chunk_item = {'value': portion}
    data = chunk_item.get('value', '')
    requested = request.args.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return jsonify({"result": "success", "widgets": requested})


def init_app(app):
    app.add_url_rule("/vehicles/pin", view_func=pin_vehicles, methods=["POST"])
