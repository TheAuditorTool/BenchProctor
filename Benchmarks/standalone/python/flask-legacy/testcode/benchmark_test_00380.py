# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import request, jsonify
import os
import hashlib
from pydantic import create_model
import contextvars


blueprint_panel: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class RateRatings(MethodView):
    def post(self):
        outline = (request.form.getlist('tags') or [''])[0]
        outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
        blueprint_panel.set(outline)
        data = blueprint_panel.get()
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        snapshot_sheet = padding.PKCS7(128).padder()
        strip = snapshot_sheet.update(str(data).encode()) + snapshot_sheet.finalize()
        page = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
        ciphertext = page.update(strip) + page.finalize()
        return jsonify({'length': len(ciphertext)}), 200
