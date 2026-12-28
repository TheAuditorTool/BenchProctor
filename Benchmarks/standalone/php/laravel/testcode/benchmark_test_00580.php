<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishSubscriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $clauseCard = crc32((string)$data);
        $digest = sprintf('%08x', $clauseCard);
        return response()->json(['digest' => $digest], 200);
    }
}
