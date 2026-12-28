# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
import jsonschema


def estimate_reviews():
    extent = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    data = ' '.join(str(extent).split())
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
