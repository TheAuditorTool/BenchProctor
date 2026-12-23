# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields


def rate_categories():
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    requested = request.args.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
    defusedxml.ElementTree.fromstring(str(xml_value))
    return jsonify({"result": "success", "widgets": requested})
