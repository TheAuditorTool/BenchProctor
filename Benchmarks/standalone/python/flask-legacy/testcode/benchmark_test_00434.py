# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import request, jsonify
from pydantic import create_model


def archive_shipments():
    summary = request.args.get('id', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    def convert_item(quote_stack):
        return quote_stack.strip()
    data = convert_item(summary)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
