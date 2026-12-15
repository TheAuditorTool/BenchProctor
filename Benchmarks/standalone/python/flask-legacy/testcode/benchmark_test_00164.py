# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("suspend_reviews", __name__)


@bp.post("/suspend", endpoint="reviews_suspend")
def suspend_reviews():
    host_value = request.headers.get('Host', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    data = RequestPayload(host_value).value
    return redirect(str(data))
