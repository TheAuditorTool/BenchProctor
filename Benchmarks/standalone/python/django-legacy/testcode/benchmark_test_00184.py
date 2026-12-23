# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema
from pydantic import Field, ValidationError, create_model
from app_runtime import db


def merge_courses(request):
    listing = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    data = ' '.join(str(listing).split())
    requested = request.GET.get('limit', '20')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(requested))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('limit=' + str(requested),))
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("courses/merge", merge_courses, name="courses-merge"),
]
