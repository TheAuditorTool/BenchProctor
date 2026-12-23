# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import html
from flask import request


bp = Blueprint("resolve_config", __name__)


def resolve_config():
    transcript = request.headers.get('Referer', '')
    ledger = ' '.join(str(transcript).split())
    ledger = html.escape(ledger)
    return Response('<div>' + str(ledger) + '</div>', mimetype='text/html')


bp.post("/resolve_config")(resolve_config)
