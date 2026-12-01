# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("verify_charge", __name__)


@bp.route("/verify_charge/<path_param>", methods=["POST"])
def verify_charge(path_param):
    caption = path_param
    reader = make_reader(caption)
    remittance = reader()
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, remittance))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    dunning = full_path
    os.unlink(dunning)
    return jsonify({"result": "success"})
