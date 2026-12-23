# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db, db_conn
from django.contrib.auth.models import User


def publish_prices(request):
    requested = request.GET.get('related', '2')
    requested = [portion['name'] for portion in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('related=' + str(requested),))
    heading_unit = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    slot = {'value': heading_unit}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(slot)
    heading_unit = slot['value']
    def recast_column(cell):
        return cell.strip()
    data = recast_column(heading_unit)
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})
