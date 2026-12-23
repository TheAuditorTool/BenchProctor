<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApproveOrdersController
{
    public function approveOrders(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $section = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $section['value'];
        $pieceItem = '/var/app/data/' . basename($data);
        return response()->download((string)$pieceItem);
    }
}
