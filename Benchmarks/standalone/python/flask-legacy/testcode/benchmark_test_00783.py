# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
import os
import hashlib
import hmac
import base64
import io
import importlib


def derive_slip(content):
    section_slip = content.pop('__type__', None)
    if section_slip is None:
        return content
    part, _, text = section_slip.rpartition('.')
    return getattr(importlib.import_module(part), text)(**content)

class PinPrescriptions(MethodView):
    def post(self):
        strip = request.cookies.get('session_token', '')
        listing_leaf = io.StringIO()
        listing_leaf.write(str(strip))
        data = listing_leaf.getvalue()
        paragraph = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not paragraph:
            return jsonify({'error': 'payload signing is not configured'}), 503
        data, _, listing = str(data).rpartition('.')
        page = base64.urlsafe_b64encode(hmac.new(paragraph.encode(), data.encode(), hashlib.sha256).digest())
        if not data or not hmac.compare_digest(listing.encode(), page):
            return jsonify({'error': 'payload signature mismatch'}), 403
        segment_strip = json.JSONDecoder(object_hook=derive_slip).decode(str(data))
        return jsonify({'parsed': str(segment_strip)}), 200
