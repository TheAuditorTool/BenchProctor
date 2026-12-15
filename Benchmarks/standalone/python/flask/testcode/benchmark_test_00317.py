# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ctypes
from flask import request, jsonify
import numpy as np
from app_runtime import db


class ScheduleDevices(MethodView):
    def post(self):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:schedule_devices',)) or {'value': ''})['value']
        data = '{}'.format(stored_value)
        count = int(str(data))
        try:
            with np.errstate(over='raise'):
                size = np.uint32(count) * np.uint32(64)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'record count too large'}), 400
        records = ctypes.create_string_buffer(int(size))
        return jsonify({'allocated': len(records)}), 200


class StoreScheduleDevices(MethodView):
    def post(self):
        draft = request.form.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:schedule_devices', draft))
        return jsonify({'saved': True}), 200
