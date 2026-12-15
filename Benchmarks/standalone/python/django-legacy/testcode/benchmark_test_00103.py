# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse
import bleach
import markdown
from app_runtime import db


class ReviewDispatches(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_dispatches',)) or {'value': ''})['value']
        data, _sep, _rest = str(stored_value).partition('\x00')
        about_text = request.GET.get('about_text', '')
        if about_text:
            request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
        resp = HttpResponse(content_type='text/html')
        resp.write('<div>' + str(data) + '</div>')
        return resp


class StoreReviewDispatches(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_dispatches', draft))
        return JsonResponse({'saved': True}, status=200)
