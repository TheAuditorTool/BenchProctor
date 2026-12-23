# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request
from pydantic import create_model


bp = Blueprint("settle_collections", __name__)


@bp.post("/settle", endpoint="collections_settle")
def settle_collections():
    cell = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = str(cell).replace('\x00', '')
    return redirect(str(data))
