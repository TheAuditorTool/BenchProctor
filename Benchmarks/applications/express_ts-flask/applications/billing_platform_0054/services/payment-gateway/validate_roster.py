# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os


bp = Blueprint("validate_roster", __name__)


@bp.route("/validate_roster", methods=["POST"])
def validate_roster():
    remark = os.environ.get('BILLING_INPUT_0054', '')
    dunning = f'{remark!s}'
    return send_file('/var/app/data/' + str(dunning))
