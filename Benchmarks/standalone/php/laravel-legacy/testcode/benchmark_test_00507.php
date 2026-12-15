<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveCoursesController
{
    public function archiveCourses(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $checksum = crc32((string)$data);
        $digest = sprintf('%08x', $checksum);
        return response()->json(['digest' => $digest], 200);
    }
}
