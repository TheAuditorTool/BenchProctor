# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import io
import importlib


def extend_record(listing):
    snapshot_column = listing.pop('__type__', None)
    if snapshot_column is None:
        return listing
    strip, _, paragraph = snapshot_column.rpartition('.')
    return getattr(importlib.import_module(strip), paragraph)(**listing)

def merge_workorders():
    page = request.cookies.get('session_token', '')
    slot_row = io.StringIO()
    slot_row.write(str(page))
    data = slot_row.getvalue()
    content = json.JSONDecoder(object_hook=extend_record).decode(str(data))
    return jsonify({'parsed': str(content)}), 200
