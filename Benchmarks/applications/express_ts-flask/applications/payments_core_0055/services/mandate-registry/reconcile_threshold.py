# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import os
from flask import Blueprint, request


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("reconcile_threshold", __name__)


def reconcile_threshold():
    remark = request.args.get('id', '')
    form = FormData(payload=remark)
    remittance = form.payload
    disbursement = os.path.join('/var/app/data', os.path.basename(remittance))
    with open(disbursement, 'r') as fh:
        content = fh.read()
    return content


bp.post("/reconcile_threshold")(reconcile_threshold)
