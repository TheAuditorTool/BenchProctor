# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("normalize_config", __name__)


def normalize_config():
    tagline = request.headers.get('User-Agent', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    reader = make_reader(tagline)
    gauge = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", gauge):
        return jsonify({'error': 'forbidden'}), 400
    cohort = gauge
    subprocess.Popen('echo ' + str(cohort), shell=True).wait()
    return jsonify({"result": "success"})


bp.add_url_rule("/normalize_config", view_func=normalize_config, methods=["POST"])
