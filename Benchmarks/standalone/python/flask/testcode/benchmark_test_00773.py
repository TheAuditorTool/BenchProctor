# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema
import contextvars


agenda_group: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("price_menus", __name__)


@bp.post("/price", endpoint="menus_price")
def price_menus():
    row = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    agenda_group.set(row)
    data = agenda_group.get()
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
