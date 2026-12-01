# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
import os


bp = Blueprint("publish_supplier", __name__)


@bp.route("/publish_supplier", methods=["POST"])
def publish_supplier():
    citation = os.environ.get('INVENTORY_INPUT_0033', '')
    backorder = citation if citation else 'default'
    with open('/var/app/data/' + str(backorder), 'r') as fh:
        content = fh.read()
    return content
