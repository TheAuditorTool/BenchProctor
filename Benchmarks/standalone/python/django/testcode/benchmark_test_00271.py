# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jwt
from app_runtime import db


def plan_projects(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_projects',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(stored_value).split(',')))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


def store_plan_projects(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_projects', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("projects/plan", plan_projects, name="projects-plan"),
    path("projects/plan/draft", store_plan_projects, name="projects-plan-draft"),
]
