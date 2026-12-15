# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def approve_teams():
    user_id = request.args.get('id', '')
    reader = make_reader(user_id)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    timeit.timeit(stmt=str(processed), number=1)
    return jsonify({"result": "success"})
