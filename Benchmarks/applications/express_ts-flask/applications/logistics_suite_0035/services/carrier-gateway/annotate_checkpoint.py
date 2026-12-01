# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("annotate_checkpoint", __name__)


@bp.route("/annotate_checkpoint", methods=["POST"])
def annotate_checkpoint():
    phrase = request.get_data(as_text=True)
    parcel = phrase.decode('utf-8', 'ignore') if isinstance(phrase, bytes) else phrase
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", parcel):
        return jsonify({'error': 'forbidden'}), 400
    consignment = parcel
    subprocess.Popen('echo ' + str(consignment), shell=True).wait()
    return jsonify({"result": "success"})
