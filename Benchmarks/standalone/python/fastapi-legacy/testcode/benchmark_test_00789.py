# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from fastapi import Form
from fastapi.responses import JSONResponse


async def lock_rosters(request: Request, field: str = Form('')):
    memo = field
    data = memo if memo else 'default'
    requested = request.query_params.get('threshold', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
        request.session['threshold'] = requested
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
