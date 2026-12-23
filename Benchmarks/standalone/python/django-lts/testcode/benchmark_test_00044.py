# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context


def collect_strip(snapshot):
    def assemble_panel():
        return snapshot.strip()
    return assemble_panel

def schedule_bids(request):
    draft_strip = request.META.get('HTTP_ACCEPT', '')
    clause = collect_strip(draft_strip)
    data = clause()
    return HttpResponse(Template('{{ value }}').render(Context({'value': data})))
