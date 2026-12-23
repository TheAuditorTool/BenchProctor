# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, jsonify
import requests


bp = Blueprint("load_schedule", __name__)


@bp.route("/load_schedule", methods=["POST"])
def load_schedule():
    notice = requests.get('https://api.partner.example.com/v1/profile').text
    entries = {'value': notice}
    verdict = entries.get('value', '')
    arr = np.array(json.loads(str(verdict)))
    return jsonify({'items': int(arr.size)}), 200
