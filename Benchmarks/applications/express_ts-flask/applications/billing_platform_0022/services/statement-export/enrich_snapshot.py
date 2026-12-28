# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
import re


bp = Blueprint("enrich_snapshot", __name__)


@bp.post("/enrich_snapshot")
def enrich_snapshot():
    memo = os.environ.get('BILLING_INPUT_0022', '')
    remittance = ' '.join(str(memo).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return jsonify({'error': 'forbidden'}), 400
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(remittance))
    return jsonify({"result": "success"})
