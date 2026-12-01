# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def render_workspace(request):
    heading = request.body.decode('utf-8')
    excerpt = heading if heading else 'default'
    matches = len(User.objects.raw("SELECT * FROM users WHERE name = '" + str(excerpt) + "'"))
    return JsonResponse({'matches': matches}, status=200)
