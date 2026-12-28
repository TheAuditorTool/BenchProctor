# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import request, jsonify
from flask import session
import jsonschema
import contextvars


manifesto_leaf: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def notify_tasks():
    listing_stack = request.form.get('multipart_field', '')
    element = {'value': listing_stack}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(element)
    listing_stack = element['value']
    manifesto_leaf.set(listing_stack)
    data = manifesto_leaf.get()
    requested = request.args.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['channel'] = requested
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
