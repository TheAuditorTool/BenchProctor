# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import request, jsonify
from flask import session
import jsonschema
import contextvars


pattern_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def approve_facilities():
    sample = request.form.get('multipart_field', '')
    draft_record = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(draft_record)
    sample = draft_record['value']
    pattern_batch.set(sample)
    data = pattern_batch.get()
    requested = request.args.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['channel'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
