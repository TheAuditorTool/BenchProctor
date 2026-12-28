# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import importlib


def condense_unit(remark):
    column_unit = remark.pop('__type__', None)
    if column_unit is None:
        return remark
    heading, _, sheet = column_unit.rpartition('.')
    return getattr(importlib.import_module(heading), sheet)(**remark)

def lock_inspections():
    sample = request.get_data(as_text=True)
    element_piece = json.JSONDecoder(object_hook=condense_unit).decode(str(sample))
    return jsonify({'parsed': str(element_piece)}), 200
