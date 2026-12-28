# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("compact_batch", __name__)


def compact_batch():
    memo = request.headers.get('Referer', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    addendum = RequestPayload(memo).value
    yaml.load(addendum, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_batch", view_func=compact_batch, methods=["POST"])
