# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import re
import subprocess
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("normalize_checkpoint", __name__)


def normalize_checkpoint(path_param):
    note = path_param
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    reader = make_reader(note)
    byline = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(byline), shell=True)
    return jsonify({"result": "success"})


bp.post("/normalize_checkpoint/<path:path_param>")(normalize_checkpoint)
