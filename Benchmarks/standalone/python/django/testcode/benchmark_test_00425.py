# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
import jsonschema


def settle_stack(sheet):
    def condense_row():
        return sheet.strip()
    return condense_row

def approve_teams(request):
    snapshot_slip = request.META.get('HTTP_ACCEPT', '')
    notice = {'value': snapshot_slip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(notice)
    snapshot_slip = notice['value']
    subject = settle_stack(snapshot_slip)
    data = subject()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    portion = os.urandom(12)
    ciphertext = portion + ChaCha20Poly1305(key).encrypt(portion, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("teams/approve", approve_teams, name="teams-approve"),
]
