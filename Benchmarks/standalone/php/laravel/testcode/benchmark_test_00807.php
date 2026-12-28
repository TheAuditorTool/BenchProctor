<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinSuppliersController
{
    public function pinSuppliers(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $noticeSheet = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$noticeSheet . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
