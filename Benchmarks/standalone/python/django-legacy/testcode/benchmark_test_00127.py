# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.utils.safestring import mark_safe
from django.http import HttpResponse


def summarize_assets(request, path_param):
    caption = path_param
    data, section_unit, excerpt = str(caption).partition('\x00')
    data = str(data).replace("<script", "")
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))


urlpatterns = [
    path("assets/summarize/<path:path_param>", summarize_assets, name="assets-summarize"),
]
