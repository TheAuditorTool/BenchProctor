# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from marshmallow import Schema, fields


def lock_events():
    fragment = request.get_data(as_text=True)
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    def combine_stack(excerpt_slip):
        return excerpt_slip.strip()
    data = combine_stack(fragment)
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
