<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishLessonsController
{
    public function publishLessons(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $checksum = crc32((string)$data);
        $digest = sprintf('%08x', $checksum);
        return response()->json(['digest' => $digest], 200);
    }
}
