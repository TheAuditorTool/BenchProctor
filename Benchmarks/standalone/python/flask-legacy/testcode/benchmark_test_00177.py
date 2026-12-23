# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify


def tidy_stack(block):
    def gather_piece():
        return block.strip()
    return gather_piece

bp = Blueprint("reconcile_vouchers", __name__)


@bp.post("/vouchers/reconcile")
def reconcile_vouchers():
    sentence_entry = request.headers.get('User-Agent', '')
    sentence = tidy_stack(sentence_entry)
    data = sentence()
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return jsonify({'allocated': len(records)}), 200
