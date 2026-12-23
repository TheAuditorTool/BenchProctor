# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


def reopen_addresses():
    requested = request.args.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = '%s' % (multipart_value,)
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success", "filters": requested})


def init_app(app):
    app.add_url_rule("/addresses/reopen", view_func=reopen_addresses, methods=["POST"])
