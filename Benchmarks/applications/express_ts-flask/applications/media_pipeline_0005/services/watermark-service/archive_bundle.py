# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, jsonify
import requests


bp = Blueprint("archive_bundle", __name__)


def archive_bundle():
    footnote = requests.get('https://api.partner.example.com/v1/profile').text
    strip_value = lambda v: v.strip()
    montage = strip_value(footnote)
    arr = np.array(json.loads(str(montage)))
    return jsonify({'items': int(arr.size)}), 200


bp.add_url_rule("/archive_bundle", view_func=archive_bundle, methods=["POST"])
