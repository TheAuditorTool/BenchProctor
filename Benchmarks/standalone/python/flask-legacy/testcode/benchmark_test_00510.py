# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re


def reopen_inspections():
    block_record = (request.headers.getlist('X-Tag') or [''])[0]
    parts = []
    for part_record in str(block_record).split(','):
        parts.append(part_record.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content
