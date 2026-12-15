# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("reserve_suppliers", __name__)


@bp.post("/suppliers/reserve")
def reserve_suppliers():
    xml_value = request.get_data(as_text=True)
    def values(item):
        yield item
    data = next(values(xml_value))
    return '', 302, {'Location': str(data)}
