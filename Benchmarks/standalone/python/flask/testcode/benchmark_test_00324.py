# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from lxml import etree
from pydantic import create_model


def assign_categories():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    parts = []
    for token in str(multipart_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    page = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), page)
    return jsonify({"result": "success"})
