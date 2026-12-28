# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


class ChroniclePiece:
    def __init__(self, sentence):
        self._raw = sentence
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def approve_partners(request):
    clause_leaf = request.body.decode('utf-8')
    clause_leaf = create_model('_RequestModel', value=(str | None, None))(value=clause_leaf).value
    data = ChroniclePiece(clause_leaf).value
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
