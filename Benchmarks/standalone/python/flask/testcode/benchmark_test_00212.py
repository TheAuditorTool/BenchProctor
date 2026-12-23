# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def rate_contracts():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    section = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = section['value']
    requested = request.args.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return jsonify({'root': doc.getroot().tag}), 200
