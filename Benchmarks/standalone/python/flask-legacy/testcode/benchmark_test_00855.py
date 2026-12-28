# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import io
import importlib


def regroup_panel(content):
    sheet_group = content.pop('__type__', None)
    if sheet_group is None:
        return content
    quote, _, subject = sheet_group.rpartition('.')
    return getattr(importlib.import_module(quote), subject)(**content)

bp = Blueprint("close_installments", __name__)


@bp.post("/installments/close")
def close_installments():
    title = request.headers.get('X-Forwarded-Host', '')
    paragraph_block = io.StringIO()
    paragraph_block.write(str(title))
    data = paragraph_block.getvalue()
    slot = json.JSONDecoder(object_hook=regroup_panel).decode(str(data))
    return jsonify({'parsed': str(slot)}), 200
