# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from pydantic import create_model


def arrange_piece(heading):
    def resolve_part():
        return heading.strip()
    return resolve_part

def plan_partners():
    block_record = request.files['upload'].read().decode('utf-8', 'ignore')
    block_record = create_model('_RequestModel', value=(str | None, None))(value=block_record).value
    cell = arrange_piece(block_record)
    data = cell()
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
