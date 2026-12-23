# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import request, jsonify
from pydantic import create_model


def suspend_parcels():
    caption = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    tile_leaf = list(str(caption).split(','))
    block = []
    while tile_leaf:
        block.append(tile_leaf.pop(0).strip())
    data = ','.join(block)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
