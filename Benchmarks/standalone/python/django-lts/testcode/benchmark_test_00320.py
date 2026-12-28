# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema
from app_runtime import db


class PublishInstallments(View):
    def post(self, request):
        phrase = request.META.get('HTTP_ACCEPT', '')
        part_stack = {'value': phrase}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(part_stack)
        phrase = part_stack['value']
        data = ','.join(map(str.strip, str(phrase).split(',')))
        requested = request.GET.get('folder', '')
        if requested:
            title = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if title is None or title['owner'] != request.session.get('user'):
                return JsonResponse({'error': 'forbidden'}, status=403)
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('folder=' + str(requested),))
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return JsonResponse({'deleted': len(ids)}, status=200)
