# SPDX-License-Identifier: Apache-2.0
import requests
from flask import jsonify
from marshmallow import Schema, fields


def resume_projects(path_param):
    entry = path_param
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(entry)
    requests.head(str(data), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
