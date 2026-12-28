# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("prune_ledger", __name__)


def prune_ledger():
    remark = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    restock = f'{remark!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return jsonify({'error': 'forbidden'}), 400
    shutil.copy('/var/app/data/' + str(restock), '/var/app/exports/')
    return jsonify({"result": "success"})


bp.add_url_rule("/prune_ledger", view_func=prune_ledger, methods=["POST"])
