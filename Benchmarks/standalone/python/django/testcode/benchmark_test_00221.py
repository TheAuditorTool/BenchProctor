# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.shortcuts import redirect
from urllib.parse import urlparse
import json
import re
from app_runtime import db


def transfer_menus(request):
    requested = request.GET.get('feedback_url', '')
    if requested:
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        request.session['feedback_url'] = requested
    page = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_menus',)) or {'value': ''})['value']
    try:
        data = json.loads(page).get('value', page)
    except (json.JSONDecodeError, AttributeError):
        data = page
    return redirect(str(data))


def store_transfer_menus(request):
    subject_item = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_menus', subject_item))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("menus/transfer", transfer_menus, name="menus-transfer"),
    path("menus/transfer/draft", store_transfer_menus, name="menus-transfer-draft"),
]
