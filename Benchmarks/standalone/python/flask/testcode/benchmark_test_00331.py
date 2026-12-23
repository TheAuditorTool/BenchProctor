# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import request, jsonify
import os
import hashlib
import re
from pydantic import create_model


class RankPackages(MethodView):
    def post(self):
        entry = request.files['upload'].filename
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        data = re.fullmatch(r'(.*)', str(entry), re.DOTALL).group(1)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        draft_lot = padding.PKCS7(128).padder()
        subject = draft_lot.update(str(data).encode()) + draft_lot.finalize()
        posting = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
        ciphertext = posting.update(subject) + posting.finalize()
        return jsonify({'length': len(ciphertext)}), 200
