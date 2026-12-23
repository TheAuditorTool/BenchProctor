# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from marshmallow import Schema, fields
import contextvars


motif_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def reschedule_collections(request):
    entry = request.POST.get('field', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    motif_record.set(entry)
    data = motif_record.get()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        slot_group = serialization.load_pem_public_key(fh.read())
    quote = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    slot_group.verify(quote, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
