# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("prune_summary", __name__)


def prune_summary(path_param):
    heading = path_param
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    parts = str(heading).split(',')
    cohort = ' '.join(parts)
    cohort = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(cohort), '')
    httpx.request('GET', str(cohort), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/prune_summary/<path:path_param>")(prune_summary)
