# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import request, jsonify
from pydantic import create_model


def transfer_payments():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    fields = {'value': json_value}
    data = fields.get('value', '')
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return jsonify({'root': doc.getroot().tag}), 200


def init_app(app):
    app.add_url_rule("/payments/transfer", view_func=transfer_payments, methods=["POST"])
