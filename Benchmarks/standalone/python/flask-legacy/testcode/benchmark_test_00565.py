# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
from lxml import etree
from pydantic import create_model


bp = Blueprint("reserve_jobs", __name__)


@bp.post("/reserve", endpoint="jobs_reserve")
def reserve_jobs():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    try:
        data = json.loads(multipart_value).get('value', multipart_value)
    except (json.JSONDecodeError, AttributeError):
        data = multipart_value
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), _parser)
    return jsonify({"result": "success"})
