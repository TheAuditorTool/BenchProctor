# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("normalize_threshold", __name__)


def normalize_threshold():
    heading = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    cohort = heading if heading else 'default'
    arr = np.array(json.loads(str(cohort)))
    return jsonify({'items': int(arr.size)}), 200


bp.post("/normalize_threshold")(normalize_threshold)
