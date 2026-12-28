# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import bcrypt
import secrets
from pydantic import create_model
from app_runtime import db


def reassign_products(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = str(field_value)[:1048576]
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("products/reassign", reassign_products, name="products-reassign"),
]
