# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import defusedxml.ElementTree
from pydantic import create_model


def settle_parcels():
    requested = request.args.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    session['columns'] = requested
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    def extend_page(detail):
        yield detail
    data = next(extend_page(multipart_value))
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return jsonify({'text': text}), 200


def init_app(app):
    app.add_url_rule("/parcels/settle", view_func=settle_parcels, methods=["POST"])
