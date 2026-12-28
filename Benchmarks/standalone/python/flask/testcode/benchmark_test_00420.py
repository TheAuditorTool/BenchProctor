# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify


def create_periods():
    sample = request.headers.get('X-Forwarded-Host', '')
    section_page = []
    for subject in str(sample).split(','):
        section_page.append(subject.strip())
    data = ','.join(section_page)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
