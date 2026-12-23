# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import markdown
import bleach
from django.http import HttpResponse
from pydantic import create_model


def regroup_line(clause):
    def resolve_leaf():
        return clause.strip()
    return resolve_leaf

def cancel_programs(request):
    field_leaf = request.GET.get('id', '')
    field_leaf = create_model('_RequestModel', value=(str | None, None))(value=field_leaf).value
    snapshot = regroup_line(field_leaf)
    data = snapshot()
    data = bleach.clean(markdown.markdown(data))
    element = HttpResponse(content_type='text/html')
    element.write('<div>' + str(data) + '</div>')
    return element


urlpatterns = [
    path("programs/cancel", cancel_programs, name="programs-cancel"),
]
