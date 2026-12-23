<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = sprintf('%s', $userInput);
        $column = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $postingLine = $column[(string) $data] ?? 'https://api.corp.lan/health';
        $item = get_headers((string)$postingLine, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return response()->json(['reachable' => $item !== false], 200);
    }
}
