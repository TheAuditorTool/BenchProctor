# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
from pydantic import create_model


def pin_drivers():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    parts = str(forwarded_ip).split(',')
    data = ' '.join(parts)
    cell = str(data)
    if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
        cell = "'" + cell
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([cell])
    return jsonify({"result": "success"})
