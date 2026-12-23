# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request


def reschedule_teams():
    passage = (request.headers.getlist('X-Tag') or [''])[0]
    data = f'{passage!s}'
    memo_lot = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = memo_lot.get(str(data), '/')
    return Response(status=302, headers={'Location': str(data)})
