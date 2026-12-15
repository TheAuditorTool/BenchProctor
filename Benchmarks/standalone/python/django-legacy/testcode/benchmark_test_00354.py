# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def tally_contracts(request):
    xml_value = request.body.decode('utf-8')
    options = {'value': '', 'mode': 'plain'} | {'value': xml_value}
    data = options['value']
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
