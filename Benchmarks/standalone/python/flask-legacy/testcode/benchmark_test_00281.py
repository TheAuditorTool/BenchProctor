# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("finalize_itineraries", __name__)


@bp.post("/itineraries/finalize")
def finalize_itineraries():
    part = request.headers.get('Accept', '')
    data = '{}'.format(part)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
