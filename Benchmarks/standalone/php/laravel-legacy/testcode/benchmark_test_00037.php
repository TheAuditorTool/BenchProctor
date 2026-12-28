<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockCarriersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $listing = '/var/app/data/' . basename($data);
        $postingLeaf = copy((string)$listing, '/var/app/archive/' . basename((string)$listing));
        return response()->json(['archived' => $postingLeaf], 200);
    }
}
