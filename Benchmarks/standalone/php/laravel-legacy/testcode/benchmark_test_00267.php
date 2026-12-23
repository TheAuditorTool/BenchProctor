<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ArchiveAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $cell = [];
        foreach (explode(',', (string) $userInput) as $topicField) { $cell[] = trim($topicField); }
        $data = implode(',', $cell);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        return response('<div>' . $processed . '</div>')->header('Content-Type', 'text/html');
    }
}
