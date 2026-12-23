<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReserveWarehousesController
{
    public function reserveWarehouses(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $quote = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $quote['value'];
        $topicItem = ltrim((string) $data, '/');
        $content = file_get_contents('/var/app/data/' . (string)$topicItem);
        return response()->json(['content' => $content], 200);
    }
}
