# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def lock_warehouses():
    requested = request.args.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('widgets=' + str(requested),))
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = f'{json_value!s}'
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return jsonify({'root': doc.getroot().tag}), 200
