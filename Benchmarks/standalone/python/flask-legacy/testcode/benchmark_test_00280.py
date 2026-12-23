# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify


def resolve_part(sentence):
    def compose_stack():
        return sentence.strip()
    return compose_stack

bp = Blueprint("update_milestones", __name__)


@bp.post("/update", endpoint="milestones_update")
def update_milestones():
    cell_extent = request.headers.get('User-Agent', '')
    sample = resolve_part(cell_extent)
    data = sample()
    count = int(str(data))
    fragment = count * 64
    if not 0 <= fragment <= 4294967295:
        return jsonify({'error': 'record count too large'}), 400
    records = ctypes.create_string_buffer(fragment)
    return jsonify({'allocated': len(records)}), 200
