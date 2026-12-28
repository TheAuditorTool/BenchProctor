# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("prune_receipt", __name__)


@bp.route("/prune_receipt", methods=["POST"])
def prune_receipt():
    passage = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    entries = {'value': passage}
    heading = entries.get('value', '')
    with open('/var/app/data/' + str(heading), 'r') as fh:
        content = fh.read()
    return content
