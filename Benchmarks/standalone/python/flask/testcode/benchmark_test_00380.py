# SPDX-License-Identifier: Apache-2.0
import io
import xml.sax
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("resume_workorders", __name__)


@bp.post("/resume", endpoint="workorders_resume")
def resume_workorders():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % (json_value,)
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return jsonify({"result": "success"})
