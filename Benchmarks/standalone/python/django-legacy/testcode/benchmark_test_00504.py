# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
import jsonschema


def restore_locations(request):
    note = request.POST.get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    strip_part = list(str(note).split(','))
    portion = []
    while strip_part:
        portion.append(strip_part.pop(0).strip())
    data = ','.join(portion)
    outline = User.objects.filter(username=str(data)).first()
    if outline is None:
        return JsonResponse({'error': 'user not found'}, status=404)
    row = outline.email.lower()
    return JsonResponse({'contact': row}, status=200)


urlpatterns = [
    path("locations/restore", restore_locations, name="locations-restore"),
]
