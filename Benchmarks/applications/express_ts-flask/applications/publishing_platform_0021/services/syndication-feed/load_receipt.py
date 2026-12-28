# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("load_receipt", __name__)


def load_receipt():
    preface = request.headers.get('User-Agent', '')
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    byline = str(preface).replace('\x00', '')
    if byline not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.run('echo ' + str(byline), shell=True)
    return jsonify({"result": "success"})


bp.post("/load_receipt")(load_receipt)
