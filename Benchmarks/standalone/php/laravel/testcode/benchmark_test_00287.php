<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishJobsController
{
    public function publishJobs(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $chunk = crc32((string)$data);
        $digest = sprintf('%08x', $chunk);
        return response()->json(['digest' => $digest], 200);
    }
}
