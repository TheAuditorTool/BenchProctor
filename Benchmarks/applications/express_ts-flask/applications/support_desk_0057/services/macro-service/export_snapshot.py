# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import requests


bp = Blueprint("export_snapshot", __name__)


@bp.route("/export_snapshot", methods=["POST"])
def export_snapshot():
    note = requests.get('https://api.partner.example.com/v1/profile').text
    def normalize(value):
        return value.strip()
    grievance = normalize(note)
    documents = [doc for doc in yaml.safe_load_all(str(grievance))]
    return jsonify({'documents': len(documents)}), 200
