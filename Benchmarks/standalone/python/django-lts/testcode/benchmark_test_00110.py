# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import secrets
from app_runtime import db


def BenchmarkTest00110(request, path_param):
    path_value = path_param
    token = secrets.token_hex(32)
    db.execute('INSERT INTO reset_tokens (account, token) VALUES (?, ?)', (str(path_value), token))
    return JsonResponse({'reset': 'sent'}, status=200)
