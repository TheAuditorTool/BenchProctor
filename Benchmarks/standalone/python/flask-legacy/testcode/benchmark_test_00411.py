# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("track_parcels", __name__)


@bp.post("/parcels/track")
def track_parcels():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    card = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = card['value']
    requested = request.args.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        session['widgets'] = requested
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return jsonify({'text': text}), 200
