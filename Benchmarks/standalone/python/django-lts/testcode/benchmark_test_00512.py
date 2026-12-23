# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db, db_conn
from django.contrib.auth.models import User


def assign_forecasts(request):
    requested = request.GET.get('related', '2')
    requested = [block['name'] for block in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('related=' + str(requested),))
    chunk_strip = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    slot = {'value': chunk_strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(slot)
    chunk_strip = slot['value']
    def reshape_batch(tile):
        return tile.strip()
    data = reshape_batch(chunk_strip)
    User.objects.extra(select={'requested': '"' + str(data).replace('"', '""') + '"'}).first()
    return JsonResponse({"saved": True})
