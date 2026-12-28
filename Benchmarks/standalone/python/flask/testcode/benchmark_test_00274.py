# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from pydantic import create_model


def pause_campaigns():
    sheet = request.form.get('field', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    section_column = list(str(sheet).split(','))
    section = []
    while section_column:
        section.append(section_column.pop(0).strip())
    data = ','.join(section)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
