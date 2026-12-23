# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def archive_channels(request):
    draft = request.GET.get('id', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    data = str(draft)[:1048576]
    text_strip = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = text_strip['name']
    return JsonResponse({'name': str(value)}, status=200)
