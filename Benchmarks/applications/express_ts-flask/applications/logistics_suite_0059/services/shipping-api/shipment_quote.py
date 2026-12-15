# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re


bp = Blueprint("quote_shipment", __name__)


def quote_shipment():
    notice = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    if not re.fullmatch("^(asc|desc|name|created)$", str(notice)):
        return jsonify({'error': 'forbidden'}), 400
    parcel = notice
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(parcel) + '</div>')
    return resp


bp.post("/quote_shipment")(quote_shipment)
