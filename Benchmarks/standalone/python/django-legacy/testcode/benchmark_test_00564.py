# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import secrets
from pydantic import create_model
from app_runtime import db


def submit_clinics(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    entry = list(str(field_value).split(','))
    column_panel = []
    while entry:
        column_panel.append(entry.pop(0).strip())
    data = ','.join(column_panel)
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("clinics/submit", submit_clinics, name="clinics-submit"),
]
