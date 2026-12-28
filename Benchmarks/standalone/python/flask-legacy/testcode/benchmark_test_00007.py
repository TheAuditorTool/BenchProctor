# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields


def rate_collections():
    requested = request.args.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = '%s' % str(xml_value)
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return jsonify({"result": "success", "filters": requested})


def init_app(app):
    app.add_url_rule("/collections/rate", view_func=rate_collections, methods=["POST"])
