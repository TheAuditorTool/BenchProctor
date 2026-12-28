# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify


bp = Blueprint("collect_record", __name__)


@bp.post("/collect_record")
def collect_record():
    notice = os.environ.get('PAYMENTS_INPUT_0031', '')
    entries = {'value': notice}
    disbursement = entries.get('value', '')
    base_dir = '/var/app/data'
    remittance = os.path.realpath(os.path.join(base_dir, disbursement))
    if not remittance.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    with open(remittance, 'r') as fh:
        content = fh.read()
    return content
