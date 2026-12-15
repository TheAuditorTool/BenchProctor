# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import HttpResponse
import markdown
import bleach
from app_runtime import db


def rank_installments(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_installments',)) or {'value': ''})['value']
    data, _sep, _rest = str(stored_value).partition('\x00')
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    processed = bleach.clean(markdown.markdown(data))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')


def store_rank_installments(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_installments', draft))
    return JsonResponse({'saved': True}, status=200)
