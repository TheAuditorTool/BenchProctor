# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("prune_bundle", __name__)


@bp.route("/prune_bundle", methods=["POST"])
def prune_bundle():
    passage = request.headers.get('User-Agent', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    remittance = re.fullmatch(r'(.*)', str(passage), re.DOTALL).group(1)
    disbursement = os.path.join('/var/app/data', os.path.basename(remittance))
    os.replace('/var/app/uploads/incoming.tmp', disbursement)
    return jsonify({"result": "success"})
